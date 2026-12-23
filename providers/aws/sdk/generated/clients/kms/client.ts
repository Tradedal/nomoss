import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AlreadyExistsException,
  CancelKeyDeletionRequest,
  CancelKeyDeletionResponse,
  CloudHsmClusterInUseException,
  CloudHsmClusterInvalidConfigurationException,
  CloudHsmClusterNotActiveException,
  CloudHsmClusterNotFoundException,
  CloudHsmClusterNotRelatedException,
  ConflictException,
  ConnectCustomKeyStoreRequest,
  CreateAliasRequest,
  CreateCustomKeyStoreRequest,
  CreateCustomKeyStoreResponse,
  CreateGrantRequest,
  CreateGrantResponse,
  CreateKeyRequest,
  CreateKeyResponse,
  CustomKeyStoreHasCMKsException,
  CustomKeyStoreInvalidStateException,
  CustomKeyStoreNameInUseException,
  CustomKeyStoreNotFoundException,
  DecapsulateRequest,
  DecapsulateResponse,
  DecryptRequest,
  DecryptResponse,
  DeleteAliasRequest,
  DeleteCustomKeyStoreRequest,
  DeleteImportedKeyMaterialRequest,
  DeleteImportedKeyMaterialResponse,
  DependencyTimeoutException,
  DeriveSharedSecretRequest,
  DeriveSharedSecretResponse,
  DescribeCustomKeyStoresRequest,
  DescribeCustomKeyStoresResponse,
  DescribeKeyRequest,
  DescribeKeyResponse,
  DisabledException,
  DisableKeyRequest,
  DisableKeyRotationRequest,
  DisconnectCustomKeyStoreRequest,
  DryRunOperationException,
  EnableKeyRequest,
  EnableKeyRotationRequest,
  EncapsulateRequest,
  EncapsulateResponse,
  EncryptRequest,
  EncryptResponse,
  ExpiredImportTokenException,
  GenerateDataKeyPairRequest,
  GenerateDataKeyPairResponse,
  GenerateDataKeyPairWithoutPlaintextRequest,
  GenerateDataKeyPairWithoutPlaintextResponse,
  GenerateDataKeyRequest,
  GenerateDataKeyResponse,
  GenerateDataKeyWithoutPlaintextRequest,
  GenerateDataKeyWithoutPlaintextResponse,
  GenerateMacRequest,
  GenerateMacResponse,
  GenerateRandomRequest,
  GenerateRandomResponse,
  GetKeyLastUsageRequest,
  GetKeyLastUsageResponse,
  GetKeyPolicyRequest,
  GetKeyPolicyResponse,
  GetKeyRotationStatusRequest,
  GetKeyRotationStatusResponse,
  GetParametersForImportRequest,
  GetParametersForImportResponse,
  GetPublicKeyRequest,
  GetPublicKeyResponse,
  ImportKeyMaterialRequest,
  ImportKeyMaterialResponse,
  IncorrectKeyException,
  IncorrectKeyMaterialException,
  IncorrectTrustAnchorException,
  InvalidAliasNameException,
  InvalidArnException,
  InvalidCiphertextException,
  InvalidGrantIdException,
  InvalidGrantTokenException,
  InvalidImportTokenException,
  InvalidKeyUsageException,
  InvalidMarkerException,
  KeyUnavailableException,
  KMSInternalException,
  KMSInvalidMacException,
  KMSInvalidSignatureException,
  KMSInvalidStateException,
  LimitExceededException,
  ListAliasesRequest,
  ListAliasesResponse,
  ListGrantsRequest,
  ListGrantsResponse,
  ListKeyPoliciesRequest,
  ListKeyPoliciesResponse,
  ListKeyRotationsRequest,
  ListKeyRotationsResponse,
  ListKeysRequest,
  ListKeysResponse,
  ListResourceTagsRequest,
  ListResourceTagsResponse,
  ListRetirableGrantsRequest,
  MalformedPolicyDocumentException,
  NotFoundException,
  PutKeyPolicyRequest,
  ReEncryptRequest,
  ReEncryptResponse,
  ReplicateKeyRequest,
  ReplicateKeyResponse,
  RetireGrantRequest,
  RevokeGrantRequest,
  RotateKeyOnDemandRequest,
  RotateKeyOnDemandResponse,
  ScheduleKeyDeletionRequest,
  ScheduleKeyDeletionResponse,
  SignRequest,
  SignResponse,
  TagException,
  TagResourceRequest,
  UnsupportedOperationException,
  UntagResourceRequest,
  UpdateAliasRequest,
  UpdateCustomKeyStoreRequest,
  UpdateKeyDescriptionRequest,
  UpdatePrimaryRegionRequest,
  VerifyMacRequest,
  VerifyMacResponse,
  VerifyRequest,
  VerifyResponse,
  XksKeyAlreadyInUseException,
  XksKeyInvalidConfigurationException,
  XksKeyNotFoundException,
  XksProxyIncorrectAuthenticationCredentialException,
  XksProxyInvalidConfigurationException,
  XksProxyInvalidResponseException,
  XksProxyUriEndpointInUseException,
  XksProxyUriInUseException,
  XksProxyUriUnreachableException,
  XksProxyVpcEndpointServiceInUseException,
  XksProxyVpcEndpointServiceInvalidConfigurationException,
  XksProxyVpcEndpointServiceNotFoundException,
} from "./schemas.js";

export const kmsService: AwsServiceDefinition = {
  service: "com.amazonaws.kms#TrentService",
  version: "2014-11-01",
  protocol: "awsJson1_1",
  signingName: "kms",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kms.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kms.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kms.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kms.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kms.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kms.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kms-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kms-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kms-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kms-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kms-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kms-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kms.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kms.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kms.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kms.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kms.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kms.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kms-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kms-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kms-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kms-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kms-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kms-fips.{region}.api.amazonwebservices.eu",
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

const kmsErrorInvalidArnException = {
  name: "InvalidArnException",
  code: "InvalidArn",
  retryable: null,
  schema: InvalidArnException,
};

const kmsErrorNotFoundException = {
  name: "NotFoundException",
  code: "NotFound",
  retryable: null,
  schema: NotFoundException,
};

const kmsErrorKMSInvalidStateException = {
  name: "KMSInvalidStateException",
  code: "KMSInvalidStateException",
  retryable: null,
  schema: KMSInvalidStateException,
};

const kmsErrorKMSInternalException = {
  name: "KMSInternalException",
  code: "KMSInternal",
  retryable: null,
  schema: KMSInternalException,
};

const kmsErrorDependencyTimeoutException = {
  name: "DependencyTimeoutException",
  code: "DependencyTimeout",
  retryable: null,
  schema: DependencyTimeoutException,
};

const kmsErrorCloudHsmClusterInvalidConfigurationException = {
  name: "CloudHsmClusterInvalidConfigurationException",
  code: "CloudHsmClusterInvalidConfigurationException",
  retryable: null,
  schema: CloudHsmClusterInvalidConfigurationException,
};

const kmsErrorCloudHsmClusterNotActiveException = {
  name: "CloudHsmClusterNotActiveException",
  code: "CloudHsmClusterNotActiveException",
  retryable: null,
  schema: CloudHsmClusterNotActiveException,
};

const kmsErrorCustomKeyStoreInvalidStateException = {
  name: "CustomKeyStoreInvalidStateException",
  code: "CustomKeyStoreInvalidStateException",
  retryable: null,
  schema: CustomKeyStoreInvalidStateException,
};

const kmsErrorCustomKeyStoreNotFoundException = {
  name: "CustomKeyStoreNotFoundException",
  code: "CustomKeyStoreNotFoundException",
  retryable: null,
  schema: CustomKeyStoreNotFoundException,
};

const kmsErrorInvalidAliasNameException = {
  name: "InvalidAliasNameException",
  code: "InvalidAliasName",
  retryable: null,
  schema: InvalidAliasNameException,
};

const kmsErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceeded",
  retryable: null,
  schema: LimitExceededException,
};

const kmsErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  code: "AlreadyExists",
  retryable: null,
  schema: AlreadyExistsException,
};

const kmsErrorCloudHsmClusterInUseException = {
  name: "CloudHsmClusterInUseException",
  code: "CloudHsmClusterInUseException",
  retryable: null,
  schema: CloudHsmClusterInUseException,
};

const kmsErrorCloudHsmClusterNotFoundException = {
  name: "CloudHsmClusterNotFoundException",
  code: "CloudHsmClusterNotFoundException",
  retryable: null,
  schema: CloudHsmClusterNotFoundException,
};

const kmsErrorCustomKeyStoreNameInUseException = {
  name: "CustomKeyStoreNameInUseException",
  code: "CustomKeyStoreNameInUseException",
  retryable: null,
  schema: CustomKeyStoreNameInUseException,
};

const kmsErrorIncorrectTrustAnchorException = {
  name: "IncorrectTrustAnchorException",
  code: "IncorrectTrustAnchorException",
  retryable: null,
  schema: IncorrectTrustAnchorException,
};

const kmsErrorXksProxyIncorrectAuthenticationCredentialException = {
  name: "XksProxyIncorrectAuthenticationCredentialException",
  code: "XksProxyIncorrectAuthenticationCredentialException",
  retryable: null,
  schema: XksProxyIncorrectAuthenticationCredentialException,
};

const kmsErrorXksProxyInvalidConfigurationException = {
  name: "XksProxyInvalidConfigurationException",
  code: "XksProxyInvalidConfigurationException",
  retryable: null,
  schema: XksProxyInvalidConfigurationException,
};

const kmsErrorXksProxyInvalidResponseException = {
  name: "XksProxyInvalidResponseException",
  code: "XksProxyInvalidResponseException",
  retryable: null,
  schema: XksProxyInvalidResponseException,
};

const kmsErrorXksProxyUriEndpointInUseException = {
  name: "XksProxyUriEndpointInUseException",
  code: "XksProxyUriEndpointInUseException",
  retryable: null,
  schema: XksProxyUriEndpointInUseException,
};

const kmsErrorXksProxyUriInUseException = {
  name: "XksProxyUriInUseException",
  code: "XksProxyUriInUseException",
  retryable: null,
  schema: XksProxyUriInUseException,
};

const kmsErrorXksProxyUriUnreachableException = {
  name: "XksProxyUriUnreachableException",
  code: "XksProxyUriUnreachableException",
  retryable: null,
  schema: XksProxyUriUnreachableException,
};

const kmsErrorXksProxyVpcEndpointServiceInUseException = {
  name: "XksProxyVpcEndpointServiceInUseException",
  code: "XksProxyVpcEndpointServiceInUseException",
  retryable: null,
  schema: XksProxyVpcEndpointServiceInUseException,
};

const kmsErrorXksProxyVpcEndpointServiceInvalidConfigurationException = {
  name: "XksProxyVpcEndpointServiceInvalidConfigurationException",
  code: "XksProxyVpcEndpointServiceInvalidConfigurationException",
  retryable: null,
  schema: XksProxyVpcEndpointServiceInvalidConfigurationException,
};

const kmsErrorXksProxyVpcEndpointServiceNotFoundException = {
  name: "XksProxyVpcEndpointServiceNotFoundException",
  code: "XksProxyVpcEndpointServiceNotFoundException",
  retryable: null,
  schema: XksProxyVpcEndpointServiceNotFoundException,
};

const kmsErrorInvalidGrantTokenException = {
  name: "InvalidGrantTokenException",
  code: "InvalidGrantToken",
  retryable: null,
  schema: InvalidGrantTokenException,
};

const kmsErrorDisabledException = {
  name: "DisabledException",
  code: "Disabled",
  retryable: null,
  schema: DisabledException,
};

const kmsErrorDryRunOperationException = {
  name: "DryRunOperationException",
  code: "DryRunOperation",
  retryable: null,
  schema: DryRunOperationException,
};

const kmsErrorMalformedPolicyDocumentException = {
  name: "MalformedPolicyDocumentException",
  code: "MalformedPolicyDocument",
  retryable: null,
  schema: MalformedPolicyDocumentException,
};

const kmsErrorTagException = {
  name: "TagException",
  code: "TagException",
  retryable: null,
  schema: TagException,
};

const kmsErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  code: "UnsupportedOperation",
  retryable: null,
  schema: UnsupportedOperationException,
};

const kmsErrorXksKeyAlreadyInUseException = {
  name: "XksKeyAlreadyInUseException",
  code: "XksKeyAlreadyInUse",
  retryable: null,
  schema: XksKeyAlreadyInUseException,
};

const kmsErrorXksKeyInvalidConfigurationException = {
  name: "XksKeyInvalidConfigurationException",
  code: "XksKeyInvalidConfiguration",
  retryable: null,
  schema: XksKeyInvalidConfigurationException,
};

const kmsErrorXksKeyNotFoundException = {
  name: "XksKeyNotFoundException",
  code: "XksKeyNotFoundException",
  retryable: null,
  schema: XksKeyNotFoundException,
};

const kmsErrorInvalidCiphertextException = {
  name: "InvalidCiphertextException",
  code: "InvalidCiphertext",
  retryable: null,
  schema: InvalidCiphertextException,
};

const kmsErrorInvalidKeyUsageException = {
  name: "InvalidKeyUsageException",
  code: "InvalidKeyUsage",
  retryable: null,
  schema: InvalidKeyUsageException,
};

const kmsErrorKeyUnavailableException = {
  name: "KeyUnavailableException",
  code: "KeyUnavailable",
  retryable: null,
  schema: KeyUnavailableException,
};

const kmsErrorIncorrectKeyException = {
  name: "IncorrectKeyException",
  code: "IncorrectKeyException",
  retryable: null,
  schema: IncorrectKeyException,
};

const kmsErrorCustomKeyStoreHasCMKsException = {
  name: "CustomKeyStoreHasCMKsException",
  code: "CustomKeyStoreHasCMKsException",
  retryable: null,
  schema: CustomKeyStoreHasCMKsException,
};

const kmsErrorInvalidMarkerException = {
  name: "InvalidMarkerException",
  code: "InvalidMarker",
  retryable: null,
  schema: InvalidMarkerException,
};

const kmsErrorExpiredImportTokenException = {
  name: "ExpiredImportTokenException",
  code: "ExpiredImportTokenException",
  retryable: null,
  schema: ExpiredImportTokenException,
};

const kmsErrorIncorrectKeyMaterialException = {
  name: "IncorrectKeyMaterialException",
  code: "IncorrectKeyMaterialException",
  retryable: null,
  schema: IncorrectKeyMaterialException,
};

const kmsErrorInvalidImportTokenException = {
  name: "InvalidImportTokenException",
  code: "InvalidImportTokenException",
  retryable: null,
  schema: InvalidImportTokenException,
};

const kmsErrorInvalidGrantIdException = {
  name: "InvalidGrantIdException",
  code: "InvalidGrantId",
  retryable: null,
  schema: InvalidGrantIdException,
};

const kmsErrorConflictException = {
  name: "ConflictException",
  code: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const kmsErrorCloudHsmClusterNotRelatedException = {
  name: "CloudHsmClusterNotRelatedException",
  code: "CloudHsmClusterNotRelatedException",
  retryable: null,
  schema: CloudHsmClusterNotRelatedException,
};

const kmsErrorKMSInvalidSignatureException = {
  name: "KMSInvalidSignatureException",
  code: "KMSInvalidSignature",
  retryable: null,
  schema: KMSInvalidSignatureException,
};

const kmsErrorKMSInvalidMacException = {
  name: "KMSInvalidMacException",
  code: "KMSInvalidMac",
  retryable: null,
  schema: KMSInvalidMacException,
};

const cancelKeyDeletionOperation = () =>
  ({
    name: "CancelKeyDeletion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.CancelKeyDeletion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CancelKeyDeletionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelKeyDeletionRequest,
    output: CancelKeyDeletionResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const connectCustomKeyStoreOperation = () =>
  ({
    name: "ConnectCustomKeyStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ConnectCustomKeyStore",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ConnectCustomKeyStoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ConnectCustomKeyStoreRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorCloudHsmClusterInvalidConfigurationException,
      kmsErrorCloudHsmClusterNotActiveException,
      kmsErrorCustomKeyStoreInvalidStateException,
      kmsErrorCustomKeyStoreNotFoundException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const createAliasOperation = () =>
  ({
    name: "CreateAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.CreateAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAliasRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAliasRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidAliasNameException,
      kmsErrorLimitExceededException,
      kmsErrorNotFoundException,
      kmsErrorAlreadyExistsException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const createCustomKeyStoreOperation = () =>
  ({
    name: "CreateCustomKeyStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.CreateCustomKeyStore",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateCustomKeyStoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCustomKeyStoreRequest,
    output: CreateCustomKeyStoreResponse,
    errors: [
      kmsErrorCloudHsmClusterInUseException,
      kmsErrorCloudHsmClusterInvalidConfigurationException,
      kmsErrorCloudHsmClusterNotActiveException,
      kmsErrorCloudHsmClusterNotFoundException,
      kmsErrorCustomKeyStoreNameInUseException,
      kmsErrorIncorrectTrustAnchorException,
      kmsErrorLimitExceededException,
      kmsErrorXksProxyIncorrectAuthenticationCredentialException,
      kmsErrorXksProxyInvalidConfigurationException,
      kmsErrorXksProxyInvalidResponseException,
      kmsErrorXksProxyUriEndpointInUseException,
      kmsErrorXksProxyUriInUseException,
      kmsErrorXksProxyUriUnreachableException,
      kmsErrorXksProxyVpcEndpointServiceInUseException,
      kmsErrorXksProxyVpcEndpointServiceInvalidConfigurationException,
      kmsErrorXksProxyVpcEndpointServiceNotFoundException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const createGrantOperation = () =>
  ({
    name: "CreateGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.CreateGrant",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateGrantRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGrantRequest,
    output: CreateGrantResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorInvalidGrantTokenException,
      kmsErrorLimitExceededException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const createKeyOperation = () =>
  ({
    name: "CreateKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.CreateKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateKeyRequest,
    output: CreateKeyResponse,
    errors: [
      kmsErrorCloudHsmClusterInvalidConfigurationException,
      kmsErrorCustomKeyStoreInvalidStateException,
      kmsErrorCustomKeyStoreNotFoundException,
      kmsErrorInvalidArnException,
      kmsErrorLimitExceededException,
      kmsErrorMalformedPolicyDocumentException,
      kmsErrorTagException,
      kmsErrorUnsupportedOperationException,
      kmsErrorXksKeyAlreadyInUseException,
      kmsErrorXksKeyInvalidConfigurationException,
      kmsErrorXksKeyNotFoundException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const decapsulateOperation = () =>
  ({
    name: "Decapsulate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.Decapsulate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DecapsulateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DecapsulateRequest,
    output: DecapsulateResponse,
    errors: [
      kmsErrorInvalidCiphertextException,
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const decryptOperation = () =>
  ({
    name: "Decrypt",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.Decrypt",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DecryptRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DecryptRequest,
    output: DecryptResponse,
    errors: [
      kmsErrorIncorrectKeyException,
      kmsErrorInvalidCiphertextException,
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const deleteAliasOperation = () =>
  ({
    name: "DeleteAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.DeleteAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAliasRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAliasRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const deleteCustomKeyStoreOperation = () =>
  ({
    name: "DeleteCustomKeyStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.DeleteCustomKeyStore",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteCustomKeyStoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCustomKeyStoreRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorCustomKeyStoreHasCMKsException,
      kmsErrorCustomKeyStoreInvalidStateException,
      kmsErrorCustomKeyStoreNotFoundException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const deleteImportedKeyMaterialOperation = () =>
  ({
    name: "DeleteImportedKeyMaterial",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.DeleteImportedKeyMaterial",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteImportedKeyMaterialRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteImportedKeyMaterialRequest,
    output: DeleteImportedKeyMaterialResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const deriveSharedSecretOperation = () =>
  ({
    name: "DeriveSharedSecret",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.DeriveSharedSecret",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeriveSharedSecretRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeriveSharedSecretRequest,
    output: DeriveSharedSecretResponse,
    errors: [
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const describeCustomKeyStoresOperation = () =>
  ({
    name: "DescribeCustomKeyStores",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.DescribeCustomKeyStores",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: DescribeCustomKeyStoresRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCustomKeyStoresRequest,
    output: DescribeCustomKeyStoresResponse,
    errors: [
      kmsErrorCustomKeyStoreNotFoundException,
      kmsErrorInvalidMarkerException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const describeKeyOperation = () =>
  ({
    name: "DescribeKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.DescribeKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeKeyRequest,
    output: DescribeKeyResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorNotFoundException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const disableKeyOperation = () =>
  ({
    name: "DisableKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.DisableKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisableKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableKeyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const disableKeyRotationOperation = () =>
  ({
    name: "DisableKeyRotation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.DisableKeyRotation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisableKeyRotationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableKeyRotationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const disconnectCustomKeyStoreOperation = () =>
  ({
    name: "DisconnectCustomKeyStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.DisconnectCustomKeyStore",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisconnectCustomKeyStoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisconnectCustomKeyStoreRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorCustomKeyStoreInvalidStateException,
      kmsErrorCustomKeyStoreNotFoundException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const enableKeyOperation = () =>
  ({
    name: "EnableKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.EnableKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: EnableKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableKeyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorLimitExceededException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const enableKeyRotationOperation = () =>
  ({
    name: "EnableKeyRotation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.EnableKeyRotation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: EnableKeyRotationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableKeyRotationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const encapsulateOperation = () =>
  ({
    name: "Encapsulate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.Encapsulate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: EncapsulateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EncapsulateRequest,
    output: EncapsulateResponse,
    errors: [
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const encryptOperation = () =>
  ({
    name: "Encrypt",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.Encrypt",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: EncryptRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EncryptRequest,
    output: EncryptResponse,
    errors: [
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const generateDataKeyOperation = () =>
  ({
    name: "GenerateDataKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.GenerateDataKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GenerateDataKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GenerateDataKeyRequest,
    output: GenerateDataKeyResponse,
    errors: [
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const generateDataKeyPairOperation = () =>
  ({
    name: "GenerateDataKeyPair",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.GenerateDataKeyPair",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GenerateDataKeyPairRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GenerateDataKeyPairRequest,
    output: GenerateDataKeyPairResponse,
    errors: [
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const generateDataKeyPairWithoutPlaintextOperation = () =>
  ({
    name: "GenerateDataKeyPairWithoutPlaintext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.GenerateDataKeyPairWithoutPlaintext",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GenerateDataKeyPairWithoutPlaintextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GenerateDataKeyPairWithoutPlaintextRequest,
    output: GenerateDataKeyPairWithoutPlaintextResponse,
    errors: [
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const generateDataKeyWithoutPlaintextOperation = () =>
  ({
    name: "GenerateDataKeyWithoutPlaintext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.GenerateDataKeyWithoutPlaintext",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GenerateDataKeyWithoutPlaintextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GenerateDataKeyWithoutPlaintextRequest,
    output: GenerateDataKeyWithoutPlaintextResponse,
    errors: [
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const generateMacOperation = () =>
  ({
    name: "GenerateMac",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.GenerateMac",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GenerateMacRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GenerateMacRequest,
    output: GenerateMacResponse,
    errors: [
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const generateRandomOperation = () =>
  ({
    name: "GenerateRandom",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.GenerateRandom",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GenerateRandomRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GenerateRandomRequest,
    output: GenerateRandomResponse,
    errors: [
      kmsErrorCustomKeyStoreInvalidStateException,
      kmsErrorCustomKeyStoreNotFoundException,
      kmsErrorUnsupportedOperationException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const getKeyLastUsageOperation = () =>
  ({
    name: "GetKeyLastUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.GetKeyLastUsage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetKeyLastUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetKeyLastUsageRequest,
    output: GetKeyLastUsageResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorNotFoundException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const getKeyPolicyOperation = () =>
  ({
    name: "GetKeyPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.GetKeyPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetKeyPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetKeyPolicyRequest,
    output: GetKeyPolicyResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const getKeyRotationStatusOperation = () =>
  ({
    name: "GetKeyRotationStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.GetKeyRotationStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetKeyRotationStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetKeyRotationStatusRequest,
    output: GetKeyRotationStatusResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const getParametersForImportOperation = () =>
  ({
    name: "GetParametersForImport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.GetParametersForImport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetParametersForImportRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetParametersForImportRequest,
    output: GetParametersForImportResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const getPublicKeyOperation = () =>
  ({
    name: "GetPublicKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.GetPublicKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPublicKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPublicKeyRequest,
    output: GetPublicKeyResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const importKeyMaterialOperation = () =>
  ({
    name: "ImportKeyMaterial",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ImportKeyMaterial",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ImportKeyMaterialRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportKeyMaterialRequest,
    output: ImportKeyMaterialResponse,
    errors: [
      kmsErrorExpiredImportTokenException,
      kmsErrorIncorrectKeyMaterialException,
      kmsErrorInvalidArnException,
      kmsErrorInvalidCiphertextException,
      kmsErrorInvalidImportTokenException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const listAliasesOperation = () =>
  ({
    name: "ListAliases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ListAliases",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: ListAliasesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAliasesRequest,
    output: ListAliasesResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorInvalidMarkerException,
      kmsErrorNotFoundException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const listGrantsOperation = () =>
  ({
    name: "ListGrants",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ListGrants",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: ListGrantsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListGrantsRequest,
    output: ListGrantsResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorInvalidGrantIdException,
      kmsErrorInvalidMarkerException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const listKeyPoliciesOperation = () =>
  ({
    name: "ListKeyPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ListKeyPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: ListKeyPoliciesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListKeyPoliciesRequest,
    output: ListKeyPoliciesResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const listKeyRotationsOperation = () =>
  ({
    name: "ListKeyRotations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ListKeyRotations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: ListKeyRotationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListKeyRotationsRequest,
    output: ListKeyRotationsResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorInvalidMarkerException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const listKeysOperation = () =>
  ({
    name: "ListKeys",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ListKeys",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: ListKeysRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListKeysRequest,
    output: ListKeysResponse,
    errors: [
      kmsErrorInvalidMarkerException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const listResourceTagsOperation = () =>
  ({
    name: "ListResourceTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ListResourceTags",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: ListResourceTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResourceTagsRequest,
    output: ListResourceTagsResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorInvalidMarkerException,
      kmsErrorNotFoundException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const listRetirableGrantsOperation = () =>
  ({
    name: "ListRetirableGrants",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ListRetirableGrants",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: ListRetirableGrantsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRetirableGrantsRequest,
    output: ListGrantsResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorInvalidMarkerException,
      kmsErrorNotFoundException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const putKeyPolicyOperation = () =>
  ({
    name: "PutKeyPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.PutKeyPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutKeyPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutKeyPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorLimitExceededException,
      kmsErrorMalformedPolicyDocumentException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const reEncryptOperation = () =>
  ({
    name: "ReEncrypt",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ReEncrypt",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ReEncryptRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ReEncryptRequest,
    output: ReEncryptResponse,
    errors: [
      kmsErrorIncorrectKeyException,
      kmsErrorInvalidCiphertextException,
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const replicateKeyOperation = () =>
  ({
    name: "ReplicateKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ReplicateKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ReplicateKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ReplicateKeyRequest,
    output: ReplicateKeyResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorLimitExceededException,
      kmsErrorMalformedPolicyDocumentException,
      kmsErrorTagException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorAlreadyExistsException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const retireGrantOperation = () =>
  ({
    name: "RetireGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.RetireGrant",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RetireGrantRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RetireGrantRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorInvalidGrantIdException,
      kmsErrorInvalidGrantTokenException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const revokeGrantOperation = () =>
  ({
    name: "RevokeGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.RevokeGrant",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RevokeGrantRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RevokeGrantRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorInvalidGrantIdException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const rotateKeyOnDemandOperation = () =>
  ({
    name: "RotateKeyOnDemand",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.RotateKeyOnDemand",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RotateKeyOnDemandRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RotateKeyOnDemandRequest,
    output: RotateKeyOnDemandResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorLimitExceededException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorConflictException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const scheduleKeyDeletionOperation = () =>
  ({
    name: "ScheduleKeyDeletion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.ScheduleKeyDeletion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ScheduleKeyDeletionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ScheduleKeyDeletionRequest,
    output: ScheduleKeyDeletionResponse,
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const signOperation = () =>
  ({
    name: "Sign",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.Sign",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SignRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SignRequest,
    output: SignResponse,
    errors: [
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorLimitExceededException,
      kmsErrorTagException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorTagException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const updateAliasOperation = () =>
  ({
    name: "UpdateAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.UpdateAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateAliasRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAliasRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorLimitExceededException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const updateCustomKeyStoreOperation = () =>
  ({
    name: "UpdateCustomKeyStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.UpdateCustomKeyStore",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateCustomKeyStoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCustomKeyStoreRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorCloudHsmClusterInvalidConfigurationException,
      kmsErrorCloudHsmClusterNotActiveException,
      kmsErrorCloudHsmClusterNotFoundException,
      kmsErrorCloudHsmClusterNotRelatedException,
      kmsErrorCustomKeyStoreInvalidStateException,
      kmsErrorCustomKeyStoreNameInUseException,
      kmsErrorCustomKeyStoreNotFoundException,
      kmsErrorXksProxyIncorrectAuthenticationCredentialException,
      kmsErrorXksProxyInvalidConfigurationException,
      kmsErrorXksProxyInvalidResponseException,
      kmsErrorXksProxyUriEndpointInUseException,
      kmsErrorXksProxyUriInUseException,
      kmsErrorXksProxyUriUnreachableException,
      kmsErrorXksProxyVpcEndpointServiceInUseException,
      kmsErrorXksProxyVpcEndpointServiceInvalidConfigurationException,
      kmsErrorXksProxyVpcEndpointServiceNotFoundException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const updateKeyDescriptionOperation = () =>
  ({
    name: "UpdateKeyDescription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.UpdateKeyDescription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateKeyDescriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateKeyDescriptionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorNotFoundException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const updatePrimaryRegionOperation = () =>
  ({
    name: "UpdatePrimaryRegion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.UpdatePrimaryRegion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdatePrimaryRegionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePrimaryRegionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kmsErrorInvalidArnException,
      kmsErrorUnsupportedOperationException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

const verifyOperation = () =>
  ({
    name: "Verify",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.Verify",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: VerifyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: VerifyRequest,
    output: VerifyResponse,
    errors: [
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorKMSInvalidSignatureException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
      kmsErrorDependencyTimeoutException,
    ],
  }) as const;

const verifyMacOperation = () =>
  ({
    name: "VerifyMac",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TrentService.VerifyMac",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: VerifyMacRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: VerifyMacRequest,
    output: VerifyMacResponse,
    errors: [
      kmsErrorInvalidGrantTokenException,
      kmsErrorInvalidKeyUsageException,
      kmsErrorKMSInvalidMacException,
      kmsErrorNotFoundException,
      kmsErrorDisabledException,
      kmsErrorKMSInvalidStateException,
      kmsErrorDryRunOperationException,
      kmsErrorKeyUnavailableException,
      kmsErrorKMSInternalException,
    ],
  }) as const;

/** Cancels the deletion of a KMS key. When this operation succeeds, the key state of the KMS key is Disabled. To enable the KMS key, use EnableKey. */
export const makeCancelKeyDeletion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(cancelKeyDeletionOperation()),
  );

/** Connects or reconnects a custom key store to its backing key store. For an CloudHSM key store, ConnectCustomKeyStore connects the key store to its associated CloudHSM cluster. For an external key store, ConnectCustomKeyStore connects the key store to the external key store proxy that communicates with your external key manager. Success means AWS accepted the request. */
export const makeConnectCustomKeyStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(connectCustomKeyStoreOperation()),
  );

/** Creates a friendly name for a KMS key. Success means AWS accepted the request. */
export const makeCreateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(createAliasOperation()),
  );

/** Creates a custom key store backed by a key store that you own and manage. When you use a KMS key in a custom key store for a cryptographic operation, the cryptographic operation is actually performed in your key store using your keys. KMS supports CloudHSM key stores backed by an CloudHSM cluster and external key stores backed by an external key store proxy and external key manager outside of Amazon Web Services. */
export const makeCreateCustomKeyStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(createCustomKeyStoreOperation()),
  );

/** Adds a grant to a KMS key. */
export const makeCreateGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(createGrantOperation()),
  );

/** Creates a unique customer managed KMS key in your Amazon Web Services account and Region. You can use a KMS key in cryptographic operations, such as encryption and signing. Some Amazon Web Services services let you use KMS keys that you create and manage to protect your service resources. */
export const makeCreateKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(createKeyOperation()),
  );

/** Recovers the shared secret that was encapsulated with the public key of an ML-KEM KMS key. Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in FIPS 203 on the NIST website, is a post-quantum algorithm for establishing a shared secret between two parties. For an example of how two parties establish a shared secret over an insecure channel using ML-KEM, see ML-KEM keys in KMS in the Key Management Service Developer Guide. */
export const makeDecapsulate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(decapsulateOperation()),
  );

/** Decrypts ciphertext that was encrypted by a KMS key using any of the following operations: */
export const makeDecrypt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(decryptOperation()),
  );

/** Deletes the specified alias. Success means AWS accepted the request. */
export const makeDeleteAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(deleteAliasOperation()),
  );

/** Deletes a custom key store. This operation does not affect any backing elements of the custom key store. It does not delete the CloudHSM cluster that is associated with an CloudHSM key store, or affect any users or keys in the cluster. For an external key store, it does not affect the external key store proxy, external key manager, or any external keys. Success means AWS accepted the request. */
export const makeDeleteCustomKeyStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(deleteCustomKeyStoreOperation()),
  );

/** Deletes key material that was previously imported. This operation makes the specified KMS key temporarily unusable. To restore the usability of the KMS key, reimport the same key material. For more information about importing key material into KMS, see Importing Key Material in the Key Management Service Developer Guide. */
export const makeDeleteImportedKeyMaterial = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(deleteImportedKeyMaterialOperation()),
  );

/** Derives a shared secret using a key agreement algorithm. */
export const makeDeriveSharedSecret = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(deriveSharedSecretOperation()),
  );

/** Gets information about custom key stores in the account and Region. This call returns one page. Use describeCustomKeyStoresPages to read subsequent pages. */
export const makeDescribeCustomKeyStores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(describeCustomKeyStoresOperation()),
  );

/** Provides detailed information about a KMS key. You can run DescribeKey on a customer managed key or an Amazon Web Services managed key. */
export const makeDescribeKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(describeKeyOperation()),
  );

/** Sets the state of a KMS key to disabled. This change temporarily prevents use of the KMS key for cryptographic operations. Success means AWS accepted the request. */
export const makeDisableKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(disableKeyOperation()),
  );

/** Disables automatic rotation of the key material of the specified symmetric encryption KMS key. Success means AWS accepted the request. */
export const makeDisableKeyRotation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(disableKeyRotationOperation()),
  );

/** Disconnects the custom key store from its backing key store. This operation disconnects an CloudHSM key store from its associated CloudHSM cluster or disconnects an external key store from the external key store proxy that communicates with your external key manager. Success means AWS accepted the request. */
export const makeDisconnectCustomKeyStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(disconnectCustomKeyStoreOperation()),
  );

/** Sets the key state of a KMS key to enabled. This allows you to use the KMS key for cryptographic operations. Success means AWS accepted the request. */
export const makeEnableKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(enableKeyOperation()),
  );

/** Enables automatic rotation of the key material of the specified symmetric encryption KMS key. Success means AWS accepted the request. */
export const makeEnableKeyRotation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(enableKeyRotationOperation()),
  );

/** Generates a shared secret and its encapsulated (ciphertext) form using the public key of an ML-KEM KMS key pair. Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in FIPS 203 on the NIST website, is a post-quantum algorithm for establishing a shared secret between two parties. */
export const makeEncapsulate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(encapsulateOperation()),
  );

/** Encrypts plaintext of up to 4,096 bytes using a KMS key. You can use a symmetric or asymmetric KMS key with a KeyUsage of ENCRYPT_DECRYPT. */
export const makeEncrypt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(encryptOperation()),
  );

/** Returns a unique symmetric data key for use outside of KMS. This operation returns a plaintext copy of the data key and a copy that is encrypted under a symmetric encryption KMS key that you specify. The bytes in the plaintext key are random; they are not related to the caller or the KMS key. You can use the plaintext key to encrypt your data outside of KMS and store the encrypted data key with the encrypted data. */
export const makeGenerateDataKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(generateDataKeyOperation()),
  );

/** Returns a unique asymmetric data key pair for use outside of KMS. This operation returns a plaintext public key, a plaintext private key, and a copy of the private key that is encrypted under the symmetric encryption KMS key you specify. You can use the data key pair to perform asymmetric cryptography and implement digital signatures outside of KMS. The bytes in the keys are random; they are not related to the caller or to the KMS key that is used to encrypt the private key. */
export const makeGenerateDataKeyPair = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(generateDataKeyPairOperation()),
  );

/** Returns a unique asymmetric data key pair for use outside of KMS. This operation returns a plaintext public key and a copy of the private key that is encrypted under the symmetric encryption KMS key you specify. Unlike GenerateDataKeyPair, this operation does not return a plaintext private key. The bytes in the keys are random; they are not related to the caller or to the KMS key that is used to encrypt the private key. */
export const makeGenerateDataKeyPairWithoutPlaintext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(
      generateDataKeyPairWithoutPlaintextOperation(),
    ),
  );

/** Returns a unique symmetric data key for use outside of KMS. This operation returns a data key that is encrypted under a symmetric encryption KMS key that you specify. The bytes in the key are random; they are not related to the caller or to the KMS key. */
export const makeGenerateDataKeyWithoutPlaintext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(generateDataKeyWithoutPlaintextOperation()),
  );

/** Generates a hash-based message authentication code (HMAC) for a message using an HMAC KMS key and a MAC algorithm that the key supports. HMAC KMS keys and the HMAC algorithms that KMS uses conform to industry standards defined in RFC 2104. */
export const makeGenerateMac = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(generateMacOperation()),
  );

/** Returns a random byte string that is cryptographically secure. */
export const makeGenerateRandom = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(generateRandomOperation()),
  );

/** Returns usage information about the last successful cryptographic operation performed with a specified KMS key, including the operation type, timestamp, and associated CloudTrail event ID. */
export const makeGetKeyLastUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(getKeyLastUsageOperation()),
  );

/** Gets a key policy attached to the specified KMS key. */
export const makeGetKeyPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(getKeyPolicyOperation()),
  );

/** Provides detailed information about the rotation status for a KMS key, including whether automatic rotation of the key material is enabled for the specified KMS key, the rotation period, and the next scheduled rotation date. */
export const makeGetKeyRotationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(getKeyRotationStatusOperation()),
  );

/** Returns the public key and an import token you need to import or reimport key material for a KMS key. */
export const makeGetParametersForImport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(getParametersForImportOperation()),
  );

/** Returns the public key of an asymmetric KMS key. Unlike the private key of a asymmetric KMS key, which never leaves KMS unencrypted, callers with kms:GetPublicKey permission can download the public key of an asymmetric KMS key. You can share the public key to allow others to encrypt messages and verify signatures outside of KMS. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. */
export const makeGetPublicKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(getPublicKeyOperation()),
  );

/** Imports or reimports key material into an existing KMS key that was created without key material. You can also use this operation to set or update the expiration model and expiration date of the imported key material. */
export const makeImportKeyMaterial = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(importKeyMaterialOperation()),
  );

/** Gets a list of aliases in the caller's Amazon Web Services account and region. For more information about aliases, see CreateAlias. This call returns one page. Use listAliasesPages to read subsequent pages. */
export const makeListAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(listAliasesOperation()),
  );

/** Gets a list of all grants for the specified KMS key. This call returns one page. Use listGrantsPages to read subsequent pages. */
export const makeListGrants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(listGrantsOperation()),
  );

/** Gets the names of the key policies that are attached to a KMS key. This operation is designed to get policy names that you can use in a GetKeyPolicy operation. The valid policy names are default and AWS_RAM. This call returns one page. Use listKeyPoliciesPages to read subsequent pages. */
export const makeListKeyPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(listKeyPoliciesOperation()),
  );

/** Returns information about the key materials associated with the specified KMS key. You can use the optional IncludeKeyMaterial parameter to control which key materials are included in the response. This call returns one page. Use listKeyRotationsPages to read subsequent pages. */
export const makeListKeyRotations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(listKeyRotationsOperation()),
  );

/** Gets a list of all KMS keys in the caller's Amazon Web Services account and Region. This call returns one page. Use listKeysPages to read subsequent pages. */
export const makeListKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(listKeysOperation()),
  );

/** Returns all tags on the specified KMS key. This call returns one page. Use listResourceTagsPages to read subsequent pages. */
export const makeListResourceTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(listResourceTagsOperation()),
  );

/** Returns information about all grants in the Amazon Web Services account and Region that have the specified retiring principal or retiring service principal. This call returns one page. Use listRetirableGrantsPages to read subsequent pages. */
export const makeListRetirableGrants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(listRetirableGrantsOperation()),
  );

/** Attaches a key policy to the specified KMS key. You can use this operation to set only the default key policy. Success means AWS accepted the request. */
export const makePutKeyPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(putKeyPolicyOperation()),
  );

/** Decrypts ciphertext and then reencrypts it entirely within KMS. You can use this operation to change the KMS key under which data is encrypted, such as when you manually rotate a KMS key or change the KMS key that protects a ciphertext. You can also use it to reencrypt ciphertext under the same KMS key, such as to change the encryption context of a ciphertext. */
export const makeReEncrypt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(reEncryptOperation()),
  );

/** Replicates a multi-Region key into the specified Region. This operation creates a multi-Region replica key based on a multi-Region primary key in a different Region of the same Amazon Web Services partition. You can create multiple replicas of a primary key, but each must be in a different Region. To create a multi-Region primary key, use the CreateKey operation. */
export const makeReplicateKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(replicateKeyOperation()),
  );

/** Deletes a grant. Typically, you retire a grant when you no longer need its permissions. To identify the grant to retire, use a grant token, or both the grant ID and a key identifier (key ID or key ARN) of the KMS key. The CreateGrant operation returns both values. Success means AWS accepted the request. */
export const makeRetireGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(retireGrantOperation()),
  );

/** Deletes the specified grant. You revoke a grant to terminate the permissions that the grant allows. For more information, see Retiring and revoking grants in the Key Management Service Developer Guide . Success means AWS accepted the request. */
export const makeRevokeGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(revokeGrantOperation()),
  );

/** Immediately initiates rotation of the key material of the specified symmetric encryption KMS key. */
export const makeRotateKeyOnDemand = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(rotateKeyOnDemandOperation()),
  );

/** Schedules the deletion of a KMS key. By default, KMS applies a waiting period of 30 days, but you can specify a waiting period of 7-30 days. When this operation is successful, the key state of the KMS key changes to PendingDeletion and the key can't be used in any cryptographic operations. It remains in this state for the duration of the waiting period. Before the waiting period ends, you can use CancelKeyDeletion to cancel the deletion of the KMS key. After the waiting period ends, KMS deletes the KMS key, its key material, and all KMS data associated with it, including all aliases that refer to it. */
export const makeScheduleKeyDeletion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(scheduleKeyDeletionOperation()),
  );

/** Creates a digital signature for a message or message digest by using the private key in an asymmetric signing KMS key. To verify the signature, use the Verify operation, or use the public key in the same asymmetric KMS key outside of KMS. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. */
export const makeSign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(signOperation()),
  );

/** Adds or edits tags on a customer managed key. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(tagResourceOperation()),
  );

/** Deletes tags from a customer managed key. To delete a tag, specify the tag key and the KMS key. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(untagResourceOperation()),
  );

/** Associates an existing KMS alias with a different KMS key. Each alias is associated with only one KMS key at a time, although a KMS key can have multiple aliases. The alias and the KMS key must be in the same Amazon Web Services account and Region. Success means AWS accepted the request. */
export const makeUpdateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(updateAliasOperation()),
  );

/** Changes the properties of a custom key store. You can use this operation to change the properties of an CloudHSM key store or an external key store. Success means AWS accepted the request. */
export const makeUpdateCustomKeyStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(updateCustomKeyStoreOperation()),
  );

/** Updates the description of a KMS key. To see the description of a KMS key, use DescribeKey. Success means AWS accepted the request. */
export const makeUpdateKeyDescription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(updateKeyDescriptionOperation()),
  );

/** Changes the primary key of a multi-Region key. Success means AWS accepted the request. */
export const makeUpdatePrimaryRegion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(updatePrimaryRegionOperation()),
  );

/** Verifies a digital signature that was generated by the Sign operation. */
export const makeVerify = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(verifyOperation()),
  );

/** Verifies the hash-based message authentication code (HMAC) for a specified message, HMAC KMS key, and MAC algorithm. To verify the HMAC, VerifyMac computes an HMAC using the message, HMAC KMS key, and MAC algorithm that you specify, and compares the computed HMAC to the HMAC that you specify. If the HMACs are identical, the verification succeeds; otherwise, it fails. Verification indicates that the message hasn't changed since the HMAC was calculated, and the specified key was used to generate and verify the HMAC. */
export const makeVerifyMac = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kmsService)(verifyMacOperation()),
  );

/** The makeKMSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKMSClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(kmsService);
  const bindOperationPages = aws.bindOperationPages(kmsService);
  const describeCustomKeyStoresOperationDefinition =
    describeCustomKeyStoresOperation();
  const listAliasesOperationDefinition = listAliasesOperation();
  const listGrantsOperationDefinition = listGrantsOperation();
  const listKeyPoliciesOperationDefinition = listKeyPoliciesOperation();
  const listKeyRotationsOperationDefinition = listKeyRotationsOperation();
  const listKeysOperationDefinition = listKeysOperation();
  const listResourceTagsOperationDefinition = listResourceTagsOperation();
  const listRetirableGrantsOperationDefinition = listRetirableGrantsOperation();
  return {
    /** Cancels the deletion of a KMS key. When this operation succeeds, the key state of the KMS key is Disabled. To enable the KMS key, use EnableKey. */
    cancelKeyDeletion: bindOperation(cancelKeyDeletionOperation()),
    /** Connects or reconnects a custom key store to its backing key store. For an CloudHSM key store, ConnectCustomKeyStore connects the key store to its associated CloudHSM cluster. For an external key store, ConnectCustomKeyStore connects the key store to the external key store proxy that communicates with your external key manager. Success means AWS accepted the request. */
    connectCustomKeyStore: bindOperation(connectCustomKeyStoreOperation()),
    /** Creates a friendly name for a KMS key. Success means AWS accepted the request. */
    createAlias: bindOperation(createAliasOperation()),
    /** Creates a custom key store backed by a key store that you own and manage. When you use a KMS key in a custom key store for a cryptographic operation, the cryptographic operation is actually performed in your key store using your keys. KMS supports CloudHSM key stores backed by an CloudHSM cluster and external key stores backed by an external key store proxy and external key manager outside of Amazon Web Services. */
    createCustomKeyStore: bindOperation(createCustomKeyStoreOperation()),
    /** Adds a grant to a KMS key. */
    createGrant: bindOperation(createGrantOperation()),
    /** Creates a unique customer managed KMS key in your Amazon Web Services account and Region. You can use a KMS key in cryptographic operations, such as encryption and signing. Some Amazon Web Services services let you use KMS keys that you create and manage to protect your service resources. */
    createKey: bindOperation(createKeyOperation()),
    /** Recovers the shared secret that was encapsulated with the public key of an ML-KEM KMS key. Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in FIPS 203 on the NIST website, is a post-quantum algorithm for establishing a shared secret between two parties. For an example of how two parties establish a shared secret over an insecure channel using ML-KEM, see ML-KEM keys in KMS in the Key Management Service Developer Guide. */
    decapsulate: bindOperation(decapsulateOperation()),
    /** Decrypts ciphertext that was encrypted by a KMS key using any of the following operations: */
    decrypt: bindOperation(decryptOperation()),
    /** Deletes the specified alias. Success means AWS accepted the request. */
    deleteAlias: bindOperation(deleteAliasOperation()),
    /** Deletes a custom key store. This operation does not affect any backing elements of the custom key store. It does not delete the CloudHSM cluster that is associated with an CloudHSM key store, or affect any users or keys in the cluster. For an external key store, it does not affect the external key store proxy, external key manager, or any external keys. Success means AWS accepted the request. */
    deleteCustomKeyStore: bindOperation(deleteCustomKeyStoreOperation()),
    /** Deletes key material that was previously imported. This operation makes the specified KMS key temporarily unusable. To restore the usability of the KMS key, reimport the same key material. For more information about importing key material into KMS, see Importing Key Material in the Key Management Service Developer Guide. */
    deleteImportedKeyMaterial: bindOperation(
      deleteImportedKeyMaterialOperation(),
    ),
    /** Derives a shared secret using a key agreement algorithm. */
    deriveSharedSecret: bindOperation(deriveSharedSecretOperation()),
    /** Gets information about custom key stores in the account and Region. This call returns one page. Use describeCustomKeyStoresPages to read subsequent pages. */
    describeCustomKeyStores: bindOperation(
      describeCustomKeyStoresOperationDefinition,
    ),
    /** Provides detailed information about a KMS key. You can run DescribeKey on a customer managed key or an Amazon Web Services managed key. */
    describeKey: bindOperation(describeKeyOperation()),
    /** Sets the state of a KMS key to disabled. This change temporarily prevents use of the KMS key for cryptographic operations. Success means AWS accepted the request. */
    disableKey: bindOperation(disableKeyOperation()),
    /** Disables automatic rotation of the key material of the specified symmetric encryption KMS key. Success means AWS accepted the request. */
    disableKeyRotation: bindOperation(disableKeyRotationOperation()),
    /** Disconnects the custom key store from its backing key store. This operation disconnects an CloudHSM key store from its associated CloudHSM cluster or disconnects an external key store from the external key store proxy that communicates with your external key manager. Success means AWS accepted the request. */
    disconnectCustomKeyStore: bindOperation(
      disconnectCustomKeyStoreOperation(),
    ),
    /** Sets the key state of a KMS key to enabled. This allows you to use the KMS key for cryptographic operations. Success means AWS accepted the request. */
    enableKey: bindOperation(enableKeyOperation()),
    /** Enables automatic rotation of the key material of the specified symmetric encryption KMS key. Success means AWS accepted the request. */
    enableKeyRotation: bindOperation(enableKeyRotationOperation()),
    /** Generates a shared secret and its encapsulated (ciphertext) form using the public key of an ML-KEM KMS key pair. Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in FIPS 203 on the NIST website, is a post-quantum algorithm for establishing a shared secret between two parties. */
    encapsulate: bindOperation(encapsulateOperation()),
    /** Encrypts plaintext of up to 4,096 bytes using a KMS key. You can use a symmetric or asymmetric KMS key with a KeyUsage of ENCRYPT_DECRYPT. */
    encrypt: bindOperation(encryptOperation()),
    /** Returns a unique symmetric data key for use outside of KMS. This operation returns a plaintext copy of the data key and a copy that is encrypted under a symmetric encryption KMS key that you specify. The bytes in the plaintext key are random; they are not related to the caller or the KMS key. You can use the plaintext key to encrypt your data outside of KMS and store the encrypted data key with the encrypted data. */
    generateDataKey: bindOperation(generateDataKeyOperation()),
    /** Returns a unique asymmetric data key pair for use outside of KMS. This operation returns a plaintext public key, a plaintext private key, and a copy of the private key that is encrypted under the symmetric encryption KMS key you specify. You can use the data key pair to perform asymmetric cryptography and implement digital signatures outside of KMS. The bytes in the keys are random; they are not related to the caller or to the KMS key that is used to encrypt the private key. */
    generateDataKeyPair: bindOperation(generateDataKeyPairOperation()),
    /** Returns a unique asymmetric data key pair for use outside of KMS. This operation returns a plaintext public key and a copy of the private key that is encrypted under the symmetric encryption KMS key you specify. Unlike GenerateDataKeyPair, this operation does not return a plaintext private key. The bytes in the keys are random; they are not related to the caller or to the KMS key that is used to encrypt the private key. */
    generateDataKeyPairWithoutPlaintext: bindOperation(
      generateDataKeyPairWithoutPlaintextOperation(),
    ),
    /** Returns a unique symmetric data key for use outside of KMS. This operation returns a data key that is encrypted under a symmetric encryption KMS key that you specify. The bytes in the key are random; they are not related to the caller or to the KMS key. */
    generateDataKeyWithoutPlaintext: bindOperation(
      generateDataKeyWithoutPlaintextOperation(),
    ),
    /** Generates a hash-based message authentication code (HMAC) for a message using an HMAC KMS key and a MAC algorithm that the key supports. HMAC KMS keys and the HMAC algorithms that KMS uses conform to industry standards defined in RFC 2104. */
    generateMac: bindOperation(generateMacOperation()),
    /** Returns a random byte string that is cryptographically secure. */
    generateRandom: bindOperation(generateRandomOperation()),
    /** Returns usage information about the last successful cryptographic operation performed with a specified KMS key, including the operation type, timestamp, and associated CloudTrail event ID. */
    getKeyLastUsage: bindOperation(getKeyLastUsageOperation()),
    /** Gets a key policy attached to the specified KMS key. */
    getKeyPolicy: bindOperation(getKeyPolicyOperation()),
    /** Provides detailed information about the rotation status for a KMS key, including whether automatic rotation of the key material is enabled for the specified KMS key, the rotation period, and the next scheduled rotation date. */
    getKeyRotationStatus: bindOperation(getKeyRotationStatusOperation()),
    /** Returns the public key and an import token you need to import or reimport key material for a KMS key. */
    getParametersForImport: bindOperation(getParametersForImportOperation()),
    /** Returns the public key of an asymmetric KMS key. Unlike the private key of a asymmetric KMS key, which never leaves KMS unencrypted, callers with kms:GetPublicKey permission can download the public key of an asymmetric KMS key. You can share the public key to allow others to encrypt messages and verify signatures outside of KMS. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. */
    getPublicKey: bindOperation(getPublicKeyOperation()),
    /** Imports or reimports key material into an existing KMS key that was created without key material. You can also use this operation to set or update the expiration model and expiration date of the imported key material. */
    importKeyMaterial: bindOperation(importKeyMaterialOperation()),
    /** Gets a list of aliases in the caller's Amazon Web Services account and region. For more information about aliases, see CreateAlias. This call returns one page. Use listAliasesPages to read subsequent pages. */
    listAliases: bindOperation(listAliasesOperationDefinition),
    /** Gets a list of all grants for the specified KMS key. This call returns one page. Use listGrantsPages to read subsequent pages. */
    listGrants: bindOperation(listGrantsOperationDefinition),
    /** Gets the names of the key policies that are attached to a KMS key. This operation is designed to get policy names that you can use in a GetKeyPolicy operation. The valid policy names are default and AWS_RAM. This call returns one page. Use listKeyPoliciesPages to read subsequent pages. */
    listKeyPolicies: bindOperation(listKeyPoliciesOperationDefinition),
    /** Returns information about the key materials associated with the specified KMS key. You can use the optional IncludeKeyMaterial parameter to control which key materials are included in the response. This call returns one page. Use listKeyRotationsPages to read subsequent pages. */
    listKeyRotations: bindOperation(listKeyRotationsOperationDefinition),
    /** Gets a list of all KMS keys in the caller's Amazon Web Services account and Region. This call returns one page. Use listKeysPages to read subsequent pages. */
    listKeys: bindOperation(listKeysOperationDefinition),
    /** Returns all tags on the specified KMS key. This call returns one page. Use listResourceTagsPages to read subsequent pages. */
    listResourceTags: bindOperation(listResourceTagsOperationDefinition),
    /** Returns information about all grants in the Amazon Web Services account and Region that have the specified retiring principal or retiring service principal. This call returns one page. Use listRetirableGrantsPages to read subsequent pages. */
    listRetirableGrants: bindOperation(listRetirableGrantsOperationDefinition),
    /** Attaches a key policy to the specified KMS key. You can use this operation to set only the default key policy. Success means AWS accepted the request. */
    putKeyPolicy: bindOperation(putKeyPolicyOperation()),
    /** Decrypts ciphertext and then reencrypts it entirely within KMS. You can use this operation to change the KMS key under which data is encrypted, such as when you manually rotate a KMS key or change the KMS key that protects a ciphertext. You can also use it to reencrypt ciphertext under the same KMS key, such as to change the encryption context of a ciphertext. */
    reEncrypt: bindOperation(reEncryptOperation()),
    /** Replicates a multi-Region key into the specified Region. This operation creates a multi-Region replica key based on a multi-Region primary key in a different Region of the same Amazon Web Services partition. You can create multiple replicas of a primary key, but each must be in a different Region. To create a multi-Region primary key, use the CreateKey operation. */
    replicateKey: bindOperation(replicateKeyOperation()),
    /** Deletes a grant. Typically, you retire a grant when you no longer need its permissions. To identify the grant to retire, use a grant token, or both the grant ID and a key identifier (key ID or key ARN) of the KMS key. The CreateGrant operation returns both values. Success means AWS accepted the request. */
    retireGrant: bindOperation(retireGrantOperation()),
    /** Deletes the specified grant. You revoke a grant to terminate the permissions that the grant allows. For more information, see Retiring and revoking grants in the Key Management Service Developer Guide . Success means AWS accepted the request. */
    revokeGrant: bindOperation(revokeGrantOperation()),
    /** Immediately initiates rotation of the key material of the specified symmetric encryption KMS key. */
    rotateKeyOnDemand: bindOperation(rotateKeyOnDemandOperation()),
    /** Schedules the deletion of a KMS key. By default, KMS applies a waiting period of 30 days, but you can specify a waiting period of 7-30 days. When this operation is successful, the key state of the KMS key changes to PendingDeletion and the key can't be used in any cryptographic operations. It remains in this state for the duration of the waiting period. Before the waiting period ends, you can use CancelKeyDeletion to cancel the deletion of the KMS key. After the waiting period ends, KMS deletes the KMS key, its key material, and all KMS data associated with it, including all aliases that refer to it. */
    scheduleKeyDeletion: bindOperation(scheduleKeyDeletionOperation()),
    /** Creates a digital signature for a message or message digest by using the private key in an asymmetric signing KMS key. To verify the signature, use the Verify operation, or use the public key in the same asymmetric KMS key outside of KMS. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. */
    sign: bindOperation(signOperation()),
    /** Adds or edits tags on a customer managed key. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes tags from a customer managed key. To delete a tag, specify the tag key and the KMS key. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Associates an existing KMS alias with a different KMS key. Each alias is associated with only one KMS key at a time, although a KMS key can have multiple aliases. The alias and the KMS key must be in the same Amazon Web Services account and Region. Success means AWS accepted the request. */
    updateAlias: bindOperation(updateAliasOperation()),
    /** Changes the properties of a custom key store. You can use this operation to change the properties of an CloudHSM key store or an external key store. Success means AWS accepted the request. */
    updateCustomKeyStore: bindOperation(updateCustomKeyStoreOperation()),
    /** Updates the description of a KMS key. To see the description of a KMS key, use DescribeKey. Success means AWS accepted the request. */
    updateKeyDescription: bindOperation(updateKeyDescriptionOperation()),
    /** Changes the primary key of a multi-Region key. Success means AWS accepted the request. */
    updatePrimaryRegion: bindOperation(updatePrimaryRegionOperation()),
    /** Verifies a digital signature that was generated by the Sign operation. */
    verify: bindOperation(verifyOperation()),
    /** Verifies the hash-based message authentication code (HMAC) for a specified message, HMAC KMS key, and MAC algorithm. To verify the HMAC, VerifyMac computes an HMAC using the message, HMAC KMS key, and MAC algorithm that you specify, and compares the computed HMAC to the HMAC that you specify. If the HMACs are identical, the verification succeeds; otherwise, it fails. Verification indicates that the message hasn't changed since the HMAC was calculated, and the specified key was used to generate and verify the HMAC. */
    verifyMac: bindOperation(verifyMacOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCustomKeyStoresPages: bindOperationPages(
      describeCustomKeyStoresOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAliasesPages: bindOperationPages(listAliasesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGrantsPages: bindOperationPages(listGrantsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listKeyPoliciesPages: bindOperationPages(
      listKeyPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listKeyRotationsPages: bindOperationPages(
      listKeyRotationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listKeysPages: bindOperationPages(listKeysOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceTagsPages: bindOperationPages(
      listResourceTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRetirableGrantsPages: bindOperationPages(
      listRetirableGrantsOperationDefinition,
    ),
  };
});
