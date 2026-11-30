import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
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

const kmsErrors = {
  InvalidArnException: {
    name: "InvalidArnException",
    code: "InvalidArn",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidArnException,
  },
  NotFoundException: {
    name: "NotFoundException",
    code: "NotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NotFoundException,
  },
  KMSInvalidStateException: {
    name: "KMSInvalidStateException",
    code: "KMSInvalidStateException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: KMSInvalidStateException,
  },
  KMSInternalException: {
    name: "KMSInternalException",
    code: "KMSInternal",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: KMSInternalException,
  },
  DependencyTimeoutException: {
    name: "DependencyTimeoutException",
    code: "DependencyTimeout",
    fault: "server",
    httpStatus: 503,
    retryable: null,
    schema: DependencyTimeoutException,
  },
  CloudHsmClusterInvalidConfigurationException: {
    name: "CloudHsmClusterInvalidConfigurationException",
    code: "CloudHsmClusterInvalidConfigurationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CloudHsmClusterInvalidConfigurationException,
  },
  CloudHsmClusterNotActiveException: {
    name: "CloudHsmClusterNotActiveException",
    code: "CloudHsmClusterNotActiveException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CloudHsmClusterNotActiveException,
  },
  CustomKeyStoreInvalidStateException: {
    name: "CustomKeyStoreInvalidStateException",
    code: "CustomKeyStoreInvalidStateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CustomKeyStoreInvalidStateException,
  },
  CustomKeyStoreNotFoundException: {
    name: "CustomKeyStoreNotFoundException",
    code: "CustomKeyStoreNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CustomKeyStoreNotFoundException,
  },
  InvalidAliasNameException: {
    name: "InvalidAliasNameException",
    code: "InvalidAliasName",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidAliasNameException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    code: "LimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  AlreadyExistsException: {
    name: "AlreadyExistsException",
    code: "AlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: AlreadyExistsException,
  },
  CloudHsmClusterInUseException: {
    name: "CloudHsmClusterInUseException",
    code: "CloudHsmClusterInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CloudHsmClusterInUseException,
  },
  CloudHsmClusterNotFoundException: {
    name: "CloudHsmClusterNotFoundException",
    code: "CloudHsmClusterNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CloudHsmClusterNotFoundException,
  },
  CustomKeyStoreNameInUseException: {
    name: "CustomKeyStoreNameInUseException",
    code: "CustomKeyStoreNameInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CustomKeyStoreNameInUseException,
  },
  IncorrectTrustAnchorException: {
    name: "IncorrectTrustAnchorException",
    code: "IncorrectTrustAnchorException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IncorrectTrustAnchorException,
  },
  XksProxyIncorrectAuthenticationCredentialException: {
    name: "XksProxyIncorrectAuthenticationCredentialException",
    code: "XksProxyIncorrectAuthenticationCredentialException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksProxyIncorrectAuthenticationCredentialException,
  },
  XksProxyInvalidConfigurationException: {
    name: "XksProxyInvalidConfigurationException",
    code: "XksProxyInvalidConfigurationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksProxyInvalidConfigurationException,
  },
  XksProxyInvalidResponseException: {
    name: "XksProxyInvalidResponseException",
    code: "XksProxyInvalidResponseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksProxyInvalidResponseException,
  },
  XksProxyUriEndpointInUseException: {
    name: "XksProxyUriEndpointInUseException",
    code: "XksProxyUriEndpointInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksProxyUriEndpointInUseException,
  },
  XksProxyUriInUseException: {
    name: "XksProxyUriInUseException",
    code: "XksProxyUriInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksProxyUriInUseException,
  },
  XksProxyUriUnreachableException: {
    name: "XksProxyUriUnreachableException",
    code: "XksProxyUriUnreachableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksProxyUriUnreachableException,
  },
  XksProxyVpcEndpointServiceInUseException: {
    name: "XksProxyVpcEndpointServiceInUseException",
    code: "XksProxyVpcEndpointServiceInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksProxyVpcEndpointServiceInUseException,
  },
  XksProxyVpcEndpointServiceInvalidConfigurationException: {
    name: "XksProxyVpcEndpointServiceInvalidConfigurationException",
    code: "XksProxyVpcEndpointServiceInvalidConfigurationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksProxyVpcEndpointServiceInvalidConfigurationException,
  },
  XksProxyVpcEndpointServiceNotFoundException: {
    name: "XksProxyVpcEndpointServiceNotFoundException",
    code: "XksProxyVpcEndpointServiceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksProxyVpcEndpointServiceNotFoundException,
  },
  InvalidGrantTokenException: {
    name: "InvalidGrantTokenException",
    code: "InvalidGrantToken",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidGrantTokenException,
  },
  DisabledException: {
    name: "DisabledException",
    code: "Disabled",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: DisabledException,
  },
  DryRunOperationException: {
    name: "DryRunOperationException",
    code: "DryRunOperation",
    fault: "client",
    httpStatus: 412,
    retryable: null,
    schema: DryRunOperationException,
  },
  MalformedPolicyDocumentException: {
    name: "MalformedPolicyDocumentException",
    code: "MalformedPolicyDocument",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MalformedPolicyDocumentException,
  },
  TagException: {
    name: "TagException",
    code: "TagException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TagException,
  },
  UnsupportedOperationException: {
    name: "UnsupportedOperationException",
    code: "UnsupportedOperation",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedOperationException,
  },
  XksKeyAlreadyInUseException: {
    name: "XksKeyAlreadyInUseException",
    code: "XksKeyAlreadyInUse",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksKeyAlreadyInUseException,
  },
  XksKeyInvalidConfigurationException: {
    name: "XksKeyInvalidConfigurationException",
    code: "XksKeyInvalidConfiguration",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksKeyInvalidConfigurationException,
  },
  XksKeyNotFoundException: {
    name: "XksKeyNotFoundException",
    code: "XksKeyNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: XksKeyNotFoundException,
  },
  InvalidCiphertextException: {
    name: "InvalidCiphertextException",
    code: "InvalidCiphertext",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidCiphertextException,
  },
  InvalidKeyUsageException: {
    name: "InvalidKeyUsageException",
    code: "InvalidKeyUsage",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidKeyUsageException,
  },
  KeyUnavailableException: {
    name: "KeyUnavailableException",
    code: "KeyUnavailable",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: KeyUnavailableException,
  },
  IncorrectKeyException: {
    name: "IncorrectKeyException",
    code: "IncorrectKeyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IncorrectKeyException,
  },
  CustomKeyStoreHasCMKsException: {
    name: "CustomKeyStoreHasCMKsException",
    code: "CustomKeyStoreHasCMKsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CustomKeyStoreHasCMKsException,
  },
  InvalidMarkerException: {
    name: "InvalidMarkerException",
    code: "InvalidMarker",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidMarkerException,
  },
  ExpiredImportTokenException: {
    name: "ExpiredImportTokenException",
    code: "ExpiredImportTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExpiredImportTokenException,
  },
  IncorrectKeyMaterialException: {
    name: "IncorrectKeyMaterialException",
    code: "IncorrectKeyMaterialException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IncorrectKeyMaterialException,
  },
  InvalidImportTokenException: {
    name: "InvalidImportTokenException",
    code: "InvalidImportTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidImportTokenException,
  },
  InvalidGrantIdException: {
    name: "InvalidGrantIdException",
    code: "InvalidGrantId",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidGrantIdException,
  },
  ConflictException: {
    name: "ConflictException",
    code: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  CloudHsmClusterNotRelatedException: {
    name: "CloudHsmClusterNotRelatedException",
    code: "CloudHsmClusterNotRelatedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CloudHsmClusterNotRelatedException,
  },
  KMSInvalidSignatureException: {
    name: "KMSInvalidSignatureException",
    code: "KMSInvalidSignature",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KMSInvalidSignatureException,
  },
  KMSInvalidMacException: {
    name: "KMSInvalidMacException",
    code: "KMSInvalidMac",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KMSInvalidMacException,
  },
};

const cancelKeyDeletionOperation = {
  name: "CancelKeyDeletion",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.CancelKeyDeletion",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CancelKeyDeletionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CancelKeyDeletionRequest,
  output: CancelKeyDeletionResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const connectCustomKeyStoreOperation = {
  name: "ConnectCustomKeyStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ConnectCustomKeyStore",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ConnectCustomKeyStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ConnectCustomKeyStoreRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.CloudHsmClusterInvalidConfigurationException,
    kmsErrors.CloudHsmClusterNotActiveException,
    kmsErrors.CustomKeyStoreInvalidStateException,
    kmsErrors.CustomKeyStoreNotFoundException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const createAliasOperation = {
  name: "CreateAlias",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.CreateAlias",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateAliasRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateAliasRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidAliasNameException,
    kmsErrors.LimitExceededException,
    kmsErrors.NotFoundException,
    kmsErrors.AlreadyExistsException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const createCustomKeyStoreOperation = {
  name: "CreateCustomKeyStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.CreateCustomKeyStore",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateCustomKeyStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateCustomKeyStoreRequest,
  output: CreateCustomKeyStoreResponse,
  errors: [
    kmsErrors.CloudHsmClusterInUseException,
    kmsErrors.CloudHsmClusterInvalidConfigurationException,
    kmsErrors.CloudHsmClusterNotActiveException,
    kmsErrors.CloudHsmClusterNotFoundException,
    kmsErrors.CustomKeyStoreNameInUseException,
    kmsErrors.IncorrectTrustAnchorException,
    kmsErrors.LimitExceededException,
    kmsErrors.XksProxyIncorrectAuthenticationCredentialException,
    kmsErrors.XksProxyInvalidConfigurationException,
    kmsErrors.XksProxyInvalidResponseException,
    kmsErrors.XksProxyUriEndpointInUseException,
    kmsErrors.XksProxyUriInUseException,
    kmsErrors.XksProxyUriUnreachableException,
    kmsErrors.XksProxyVpcEndpointServiceInUseException,
    kmsErrors.XksProxyVpcEndpointServiceInvalidConfigurationException,
    kmsErrors.XksProxyVpcEndpointServiceNotFoundException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const createGrantOperation = {
  name: "CreateGrant",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.CreateGrant",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateGrantRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateGrantRequest,
  output: CreateGrantResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.LimitExceededException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const createKeyOperation = {
  name: "CreateKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.CreateKey",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateKeyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateKeyRequest,
  output: CreateKeyResponse,
  errors: [
    kmsErrors.CloudHsmClusterInvalidConfigurationException,
    kmsErrors.CustomKeyStoreInvalidStateException,
    kmsErrors.CustomKeyStoreNotFoundException,
    kmsErrors.InvalidArnException,
    kmsErrors.LimitExceededException,
    kmsErrors.MalformedPolicyDocumentException,
    kmsErrors.TagException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.XksKeyAlreadyInUseException,
    kmsErrors.XksKeyInvalidConfigurationException,
    kmsErrors.XksKeyNotFoundException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const decapsulateOperation = {
  name: "Decapsulate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.Decapsulate",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DecapsulateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DecapsulateRequest,
  output: DecapsulateResponse,
  errors: [
    kmsErrors.InvalidCiphertextException,
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const decryptOperation = {
  name: "Decrypt",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.Decrypt",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DecryptRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DecryptRequest,
  output: DecryptResponse,
  errors: [
    kmsErrors.IncorrectKeyException,
    kmsErrors.InvalidCiphertextException,
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const deleteAliasOperation = {
  name: "DeleteAlias",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.DeleteAlias",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteAliasRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteAliasRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const deleteCustomKeyStoreOperation = {
  name: "DeleteCustomKeyStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.DeleteCustomKeyStore",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteCustomKeyStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteCustomKeyStoreRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.CustomKeyStoreHasCMKsException,
    kmsErrors.CustomKeyStoreInvalidStateException,
    kmsErrors.CustomKeyStoreNotFoundException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const deleteImportedKeyMaterialOperation = {
  name: "DeleteImportedKeyMaterial",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.DeleteImportedKeyMaterial",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteImportedKeyMaterialRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteImportedKeyMaterialRequest,
  output: DeleteImportedKeyMaterialResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const deriveSharedSecretOperation = {
  name: "DeriveSharedSecret",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.DeriveSharedSecret",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeriveSharedSecretRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeriveSharedSecretRequest,
  output: DeriveSharedSecretResponse,
  errors: [
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const describeCustomKeyStoresOperation = {
  name: "DescribeCustomKeyStores",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.DescribeCustomKeyStores",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "CustomKeyStores",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeCustomKeyStoresRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeCustomKeyStoresRequest,
  output: DescribeCustomKeyStoresResponse,
  errors: [
    kmsErrors.CustomKeyStoreNotFoundException,
    kmsErrors.InvalidMarkerException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const describeKeyOperation = {
  name: "DescribeKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.DescribeKey",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeKeyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeKeyRequest,
  output: DescribeKeyResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const disableKeyOperation = {
  name: "DisableKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.DisableKey",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisableKeyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisableKeyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const disableKeyRotationOperation = {
  name: "DisableKeyRotation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.DisableKeyRotation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisableKeyRotationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisableKeyRotationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const disconnectCustomKeyStoreOperation = {
  name: "DisconnectCustomKeyStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.DisconnectCustomKeyStore",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisconnectCustomKeyStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisconnectCustomKeyStoreRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.CustomKeyStoreInvalidStateException,
    kmsErrors.CustomKeyStoreNotFoundException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const enableKeyOperation = {
  name: "EnableKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.EnableKey",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EnableKeyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: EnableKeyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.LimitExceededException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const enableKeyRotationOperation = {
  name: "EnableKeyRotation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.EnableKeyRotation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EnableKeyRotationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: EnableKeyRotationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const encapsulateOperation = {
  name: "Encapsulate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.Encapsulate",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EncapsulateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: EncapsulateRequest,
  output: EncapsulateResponse,
  errors: [
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const encryptOperation = {
  name: "Encrypt",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.Encrypt",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EncryptRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: EncryptRequest,
  output: EncryptResponse,
  errors: [
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const generateDataKeyOperation = {
  name: "GenerateDataKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.GenerateDataKey",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GenerateDataKeyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GenerateDataKeyRequest,
  output: GenerateDataKeyResponse,
  errors: [
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const generateDataKeyPairOperation = {
  name: "GenerateDataKeyPair",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.GenerateDataKeyPair",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GenerateDataKeyPairRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GenerateDataKeyPairRequest,
  output: GenerateDataKeyPairResponse,
  errors: [
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const generateDataKeyPairWithoutPlaintextOperation = {
  name: "GenerateDataKeyPairWithoutPlaintext",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.GenerateDataKeyPairWithoutPlaintext",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GenerateDataKeyPairWithoutPlaintextRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GenerateDataKeyPairWithoutPlaintextRequest,
  output: GenerateDataKeyPairWithoutPlaintextResponse,
  errors: [
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const generateDataKeyWithoutPlaintextOperation = {
  name: "GenerateDataKeyWithoutPlaintext",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.GenerateDataKeyWithoutPlaintext",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GenerateDataKeyWithoutPlaintextRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GenerateDataKeyWithoutPlaintextRequest,
  output: GenerateDataKeyWithoutPlaintextResponse,
  errors: [
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const generateMacOperation = {
  name: "GenerateMac",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.GenerateMac",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GenerateMacRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GenerateMacRequest,
  output: GenerateMacResponse,
  errors: [
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const generateRandomOperation = {
  name: "GenerateRandom",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.GenerateRandom",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GenerateRandomRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GenerateRandomRequest,
  output: GenerateRandomResponse,
  errors: [
    kmsErrors.CustomKeyStoreInvalidStateException,
    kmsErrors.CustomKeyStoreNotFoundException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const getKeyLastUsageOperation = {
  name: "GetKeyLastUsage",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.GetKeyLastUsage",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetKeyLastUsageRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetKeyLastUsageRequest,
  output: GetKeyLastUsageResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const getKeyPolicyOperation = {
  name: "GetKeyPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.GetKeyPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetKeyPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetKeyPolicyRequest,
  output: GetKeyPolicyResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const getKeyRotationStatusOperation = {
  name: "GetKeyRotationStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.GetKeyRotationStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetKeyRotationStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetKeyRotationStatusRequest,
  output: GetKeyRotationStatusResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const getParametersForImportOperation = {
  name: "GetParametersForImport",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.GetParametersForImport",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetParametersForImportRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetParametersForImportRequest,
  output: GetParametersForImportResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const getPublicKeyOperation = {
  name: "GetPublicKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.GetPublicKey",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetPublicKeyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetPublicKeyRequest,
  output: GetPublicKeyResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const importKeyMaterialOperation = {
  name: "ImportKeyMaterial",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ImportKeyMaterial",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ImportKeyMaterialRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ImportKeyMaterialRequest,
  output: ImportKeyMaterialResponse,
  errors: [
    kmsErrors.ExpiredImportTokenException,
    kmsErrors.IncorrectKeyMaterialException,
    kmsErrors.InvalidArnException,
    kmsErrors.InvalidCiphertextException,
    kmsErrors.InvalidImportTokenException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const listAliasesOperation = {
  name: "ListAliases",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ListAliases",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "Aliases",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListAliasesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAliasesRequest,
  output: ListAliasesResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.InvalidMarkerException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const listGrantsOperation = {
  name: "ListGrants",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ListGrants",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "Grants",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListGrantsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListGrantsRequest,
  output: ListGrantsResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.InvalidGrantIdException,
    kmsErrors.InvalidMarkerException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const listKeyPoliciesOperation = {
  name: "ListKeyPolicies",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ListKeyPolicies",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "PolicyNames",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListKeyPoliciesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListKeyPoliciesRequest,
  output: ListKeyPoliciesResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const listKeyRotationsOperation = {
  name: "ListKeyRotations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ListKeyRotations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "Rotations",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListKeyRotationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListKeyRotationsRequest,
  output: ListKeyRotationsResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.InvalidMarkerException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const listKeysOperation = {
  name: "ListKeys",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ListKeys",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "Keys",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListKeysRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListKeysRequest,
  output: ListKeysResponse,
  errors: [
    kmsErrors.InvalidMarkerException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const listResourceTagsOperation = {
  name: "ListResourceTags",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ListResourceTags",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "Tags",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListResourceTagsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListResourceTagsRequest,
  output: ListResourceTagsResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.InvalidMarkerException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const listRetirableGrantsOperation = {
  name: "ListRetirableGrants",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ListRetirableGrants",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "Grants",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListRetirableGrantsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListRetirableGrantsRequest,
  output: ListGrantsResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.InvalidMarkerException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const putKeyPolicyOperation = {
  name: "PutKeyPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.PutKeyPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutKeyPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutKeyPolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.LimitExceededException,
    kmsErrors.MalformedPolicyDocumentException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const reEncryptOperation = {
  name: "ReEncrypt",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ReEncrypt",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ReEncryptRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ReEncryptRequest,
  output: ReEncryptResponse,
  errors: [
    kmsErrors.IncorrectKeyException,
    kmsErrors.InvalidCiphertextException,
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const replicateKeyOperation = {
  name: "ReplicateKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ReplicateKey",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ReplicateKeyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ReplicateKeyRequest,
  output: ReplicateKeyResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.LimitExceededException,
    kmsErrors.MalformedPolicyDocumentException,
    kmsErrors.TagException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.AlreadyExistsException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const retireGrantOperation = {
  name: "RetireGrant",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.RetireGrant",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RetireGrantRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RetireGrantRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.InvalidGrantIdException,
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const revokeGrantOperation = {
  name: "RevokeGrant",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.RevokeGrant",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RevokeGrantRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RevokeGrantRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.InvalidGrantIdException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const rotateKeyOnDemandOperation = {
  name: "RotateKeyOnDemand",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.RotateKeyOnDemand",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RotateKeyOnDemandRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RotateKeyOnDemandRequest,
  output: RotateKeyOnDemandResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.LimitExceededException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.ConflictException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const scheduleKeyDeletionOperation = {
  name: "ScheduleKeyDeletion",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.ScheduleKeyDeletion",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ScheduleKeyDeletionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ScheduleKeyDeletionRequest,
  output: ScheduleKeyDeletionResponse,
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const signOperation = {
  name: "Sign",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.Sign",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SignRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SignRequest,
  output: SignResponse,
  errors: [
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.LimitExceededException,
    kmsErrors.TagException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.TagException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const updateAliasOperation = {
  name: "UpdateAlias",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.UpdateAlias",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateAliasRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateAliasRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.LimitExceededException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const updateCustomKeyStoreOperation = {
  name: "UpdateCustomKeyStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.UpdateCustomKeyStore",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateCustomKeyStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateCustomKeyStoreRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.CloudHsmClusterInvalidConfigurationException,
    kmsErrors.CloudHsmClusterNotActiveException,
    kmsErrors.CloudHsmClusterNotFoundException,
    kmsErrors.CloudHsmClusterNotRelatedException,
    kmsErrors.CustomKeyStoreInvalidStateException,
    kmsErrors.CustomKeyStoreNameInUseException,
    kmsErrors.CustomKeyStoreNotFoundException,
    kmsErrors.XksProxyIncorrectAuthenticationCredentialException,
    kmsErrors.XksProxyInvalidConfigurationException,
    kmsErrors.XksProxyInvalidResponseException,
    kmsErrors.XksProxyUriEndpointInUseException,
    kmsErrors.XksProxyUriInUseException,
    kmsErrors.XksProxyUriUnreachableException,
    kmsErrors.XksProxyVpcEndpointServiceInUseException,
    kmsErrors.XksProxyVpcEndpointServiceInvalidConfigurationException,
    kmsErrors.XksProxyVpcEndpointServiceNotFoundException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const updateKeyDescriptionOperation = {
  name: "UpdateKeyDescription",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.UpdateKeyDescription",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateKeyDescriptionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateKeyDescriptionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.NotFoundException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const updatePrimaryRegionOperation = {
  name: "UpdatePrimaryRegion",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.UpdatePrimaryRegion",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdatePrimaryRegionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdatePrimaryRegionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    kmsErrors.InvalidArnException,
    kmsErrors.UnsupportedOperationException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.KMSInternalException,
  ],
} as const;

const verifyOperation = {
  name: "Verify",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.Verify",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: VerifyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: VerifyRequest,
  output: VerifyResponse,
  errors: [
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.KMSInvalidSignatureException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
    kmsErrors.DependencyTimeoutException,
  ],
} as const;

const verifyMacOperation = {
  name: "VerifyMac",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "TrentService.VerifyMac",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: VerifyMacRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: VerifyMacRequest,
  output: VerifyMacResponse,
  errors: [
    kmsErrors.InvalidGrantTokenException,
    kmsErrors.InvalidKeyUsageException,
    kmsErrors.KMSInvalidMacException,
    kmsErrors.NotFoundException,
    kmsErrors.DisabledException,
    kmsErrors.KMSInvalidStateException,
    kmsErrors.DryRunOperationException,
    kmsErrors.KeyUnavailableException,
    kmsErrors.KMSInternalException,
  ],
} as const;

/** The makeKMSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKMSClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(kmsService);
  const bindOperationPages = aws.bindOperationPages(kmsService);
  return {
    /** Cancels the deletion of a KMS key. When this operation succeeds, the key state of the KMS key is Disabled. To enable the KMS key, use EnableKey. */
    cancelKeyDeletion: bindOperation(cancelKeyDeletionOperation),
    /** Connects or reconnects a custom key store to its backing key store. For an CloudHSM key store, ConnectCustomKeyStore connects the key store to its associated CloudHSM cluster. For an external key store, ConnectCustomKeyStore connects the key store to the external key store proxy that communicates with your external key manager. Success means AWS accepted the request. */
    connectCustomKeyStore: bindOperation(connectCustomKeyStoreOperation),
    /** Creates a friendly name for a KMS key. Success means AWS accepted the request. */
    createAlias: bindOperation(createAliasOperation),
    /** Creates a custom key store backed by a key store that you own and manage. When you use a KMS key in a custom key store for a cryptographic operation, the cryptographic operation is actually performed in your key store using your keys. KMS supports CloudHSM key stores backed by an CloudHSM cluster and external key stores backed by an external key store proxy and external key manager outside of Amazon Web Services. */
    createCustomKeyStore: bindOperation(createCustomKeyStoreOperation),
    /** Adds a grant to a KMS key. */
    createGrant: bindOperation(createGrantOperation),
    /** Creates a unique customer managed KMS key in your Amazon Web Services account and Region. You can use a KMS key in cryptographic operations, such as encryption and signing. Some Amazon Web Services services let you use KMS keys that you create and manage to protect your service resources. */
    createKey: bindOperation(createKeyOperation),
    /** Recovers the shared secret that was encapsulated with the public key of an ML-KEM KMS key. Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in FIPS 203 on the NIST website, is a post-quantum algorithm for establishing a shared secret between two parties. For an example of how two parties establish a shared secret over an insecure channel using ML-KEM, see ML-KEM keys in KMS in the Key Management Service Developer Guide. */
    decapsulate: bindOperation(decapsulateOperation),
    /** Decrypts ciphertext that was encrypted by a KMS key using any of the following operations: */
    decrypt: bindOperation(decryptOperation),
    /** Deletes the specified alias. Success means AWS accepted the request. */
    deleteAlias: bindOperation(deleteAliasOperation),
    /** Deletes a custom key store. This operation does not affect any backing elements of the custom key store. It does not delete the CloudHSM cluster that is associated with an CloudHSM key store, or affect any users or keys in the cluster. For an external key store, it does not affect the external key store proxy, external key manager, or any external keys. Success means AWS accepted the request. */
    deleteCustomKeyStore: bindOperation(deleteCustomKeyStoreOperation),
    /** Deletes key material that was previously imported. This operation makes the specified KMS key temporarily unusable. To restore the usability of the KMS key, reimport the same key material. For more information about importing key material into KMS, see Importing Key Material in the Key Management Service Developer Guide. */
    deleteImportedKeyMaterial: bindOperation(
      deleteImportedKeyMaterialOperation,
    ),
    /** Derives a shared secret using a key agreement algorithm. */
    deriveSharedSecret: bindOperation(deriveSharedSecretOperation),
    /** Gets information about custom key stores in the account and Region. This call returns one page. Use describeCustomKeyStoresPages to read subsequent pages. */
    describeCustomKeyStores: bindOperation(describeCustomKeyStoresOperation),
    /** Provides detailed information about a KMS key. You can run DescribeKey on a customer managed key or an Amazon Web Services managed key. */
    describeKey: bindOperation(describeKeyOperation),
    /** Sets the state of a KMS key to disabled. This change temporarily prevents use of the KMS key for cryptographic operations. Success means AWS accepted the request. */
    disableKey: bindOperation(disableKeyOperation),
    /** Disables automatic rotation of the key material of the specified symmetric encryption KMS key. Success means AWS accepted the request. */
    disableKeyRotation: bindOperation(disableKeyRotationOperation),
    /** Disconnects the custom key store from its backing key store. This operation disconnects an CloudHSM key store from its associated CloudHSM cluster or disconnects an external key store from the external key store proxy that communicates with your external key manager. Success means AWS accepted the request. */
    disconnectCustomKeyStore: bindOperation(disconnectCustomKeyStoreOperation),
    /** Sets the key state of a KMS key to enabled. This allows you to use the KMS key for cryptographic operations. Success means AWS accepted the request. */
    enableKey: bindOperation(enableKeyOperation),
    /** Enables automatic rotation of the key material of the specified symmetric encryption KMS key. Success means AWS accepted the request. */
    enableKeyRotation: bindOperation(enableKeyRotationOperation),
    /** Generates a shared secret and its encapsulated (ciphertext) form using the public key of an ML-KEM KMS key pair. Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM), specified in FIPS 203 on the NIST website, is a post-quantum algorithm for establishing a shared secret between two parties. */
    encapsulate: bindOperation(encapsulateOperation),
    /** Encrypts plaintext of up to 4,096 bytes using a KMS key. You can use a symmetric or asymmetric KMS key with a KeyUsage of ENCRYPT_DECRYPT. */
    encrypt: bindOperation(encryptOperation),
    /** Returns a unique symmetric data key for use outside of KMS. This operation returns a plaintext copy of the data key and a copy that is encrypted under a symmetric encryption KMS key that you specify. The bytes in the plaintext key are random; they are not related to the caller or the KMS key. You can use the plaintext key to encrypt your data outside of KMS and store the encrypted data key with the encrypted data. */
    generateDataKey: bindOperation(generateDataKeyOperation),
    /** Returns a unique asymmetric data key pair for use outside of KMS. This operation returns a plaintext public key, a plaintext private key, and a copy of the private key that is encrypted under the symmetric encryption KMS key you specify. You can use the data key pair to perform asymmetric cryptography and implement digital signatures outside of KMS. The bytes in the keys are random; they are not related to the caller or to the KMS key that is used to encrypt the private key. */
    generateDataKeyPair: bindOperation(generateDataKeyPairOperation),
    /** Returns a unique asymmetric data key pair for use outside of KMS. This operation returns a plaintext public key and a copy of the private key that is encrypted under the symmetric encryption KMS key you specify. Unlike GenerateDataKeyPair, this operation does not return a plaintext private key. The bytes in the keys are random; they are not related to the caller or to the KMS key that is used to encrypt the private key. */
    generateDataKeyPairWithoutPlaintext: bindOperation(
      generateDataKeyPairWithoutPlaintextOperation,
    ),
    /** Returns a unique symmetric data key for use outside of KMS. This operation returns a data key that is encrypted under a symmetric encryption KMS key that you specify. The bytes in the key are random; they are not related to the caller or to the KMS key. */
    generateDataKeyWithoutPlaintext: bindOperation(
      generateDataKeyWithoutPlaintextOperation,
    ),
    /** Generates a hash-based message authentication code (HMAC) for a message using an HMAC KMS key and a MAC algorithm that the key supports. HMAC KMS keys and the HMAC algorithms that KMS uses conform to industry standards defined in RFC 2104. */
    generateMac: bindOperation(generateMacOperation),
    /** Returns a random byte string that is cryptographically secure. */
    generateRandom: bindOperation(generateRandomOperation),
    /** Returns usage information about the last successful cryptographic operation performed with a specified KMS key, including the operation type, timestamp, and associated CloudTrail event ID. */
    getKeyLastUsage: bindOperation(getKeyLastUsageOperation),
    /** Gets a key policy attached to the specified KMS key. */
    getKeyPolicy: bindOperation(getKeyPolicyOperation),
    /** Provides detailed information about the rotation status for a KMS key, including whether automatic rotation of the key material is enabled for the specified KMS key, the rotation period, and the next scheduled rotation date. */
    getKeyRotationStatus: bindOperation(getKeyRotationStatusOperation),
    /** Returns the public key and an import token you need to import or reimport key material for a KMS key. */
    getParametersForImport: bindOperation(getParametersForImportOperation),
    /** Returns the public key of an asymmetric KMS key. Unlike the private key of a asymmetric KMS key, which never leaves KMS unencrypted, callers with kms:GetPublicKey permission can download the public key of an asymmetric KMS key. You can share the public key to allow others to encrypt messages and verify signatures outside of KMS. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. */
    getPublicKey: bindOperation(getPublicKeyOperation),
    /** Imports or reimports key material into an existing KMS key that was created without key material. You can also use this operation to set or update the expiration model and expiration date of the imported key material. */
    importKeyMaterial: bindOperation(importKeyMaterialOperation),
    /** Gets a list of aliases in the caller's Amazon Web Services account and region. For more information about aliases, see CreateAlias. This call returns one page. Use listAliasesPages to read subsequent pages. */
    listAliases: bindOperation(listAliasesOperation),
    /** Gets a list of all grants for the specified KMS key. This call returns one page. Use listGrantsPages to read subsequent pages. */
    listGrants: bindOperation(listGrantsOperation),
    /** Gets the names of the key policies that are attached to a KMS key. This operation is designed to get policy names that you can use in a GetKeyPolicy operation. However, the only valid policy name is default. This call returns one page. Use listKeyPoliciesPages to read subsequent pages. */
    listKeyPolicies: bindOperation(listKeyPoliciesOperation),
    /** Returns information about the key materials associated with the specified KMS key. You can use the optional IncludeKeyMaterial parameter to control which key materials are included in the response. This call returns one page. Use listKeyRotationsPages to read subsequent pages. */
    listKeyRotations: bindOperation(listKeyRotationsOperation),
    /** Gets a list of all KMS keys in the caller's Amazon Web Services account and Region. This call returns one page. Use listKeysPages to read subsequent pages. */
    listKeys: bindOperation(listKeysOperation),
    /** Returns all tags on the specified KMS key. This call returns one page. Use listResourceTagsPages to read subsequent pages. */
    listResourceTags: bindOperation(listResourceTagsOperation),
    /** Returns information about all grants in the Amazon Web Services account and Region that have the specified retiring principal or retiring service principal. This call returns one page. Use listRetirableGrantsPages to read subsequent pages. */
    listRetirableGrants: bindOperation(listRetirableGrantsOperation),
    /** Attaches a key policy to the specified KMS key. Success means AWS accepted the request. */
    putKeyPolicy: bindOperation(putKeyPolicyOperation),
    /** Decrypts ciphertext and then reencrypts it entirely within KMS. You can use this operation to change the KMS key under which data is encrypted, such as when you manually rotate a KMS key or change the KMS key that protects a ciphertext. You can also use it to reencrypt ciphertext under the same KMS key, such as to change the encryption context of a ciphertext. */
    reEncrypt: bindOperation(reEncryptOperation),
    /** Replicates a multi-Region key into the specified Region. This operation creates a multi-Region replica key based on a multi-Region primary key in a different Region of the same Amazon Web Services partition. You can create multiple replicas of a primary key, but each must be in a different Region. To create a multi-Region primary key, use the CreateKey operation. */
    replicateKey: bindOperation(replicateKeyOperation),
    /** Deletes a grant. Typically, you retire a grant when you no longer need its permissions. To identify the grant to retire, use a grant token, or both the grant ID and a key identifier (key ID or key ARN) of the KMS key. The CreateGrant operation returns both values. Success means AWS accepted the request. */
    retireGrant: bindOperation(retireGrantOperation),
    /** Deletes the specified grant. You revoke a grant to terminate the permissions that the grant allows. For more information, see Retiring and revoking grants in the Key Management Service Developer Guide . Success means AWS accepted the request. */
    revokeGrant: bindOperation(revokeGrantOperation),
    /** Immediately initiates rotation of the key material of the specified symmetric encryption KMS key. */
    rotateKeyOnDemand: bindOperation(rotateKeyOnDemandOperation),
    /** Schedules the deletion of a KMS key. By default, KMS applies a waiting period of 30 days, but you can specify a waiting period of 7-30 days. When this operation is successful, the key state of the KMS key changes to PendingDeletion and the key can't be used in any cryptographic operations. It remains in this state for the duration of the waiting period. Before the waiting period ends, you can use CancelKeyDeletion to cancel the deletion of the KMS key. After the waiting period ends, KMS deletes the KMS key, its key material, and all KMS data associated with it, including all aliases that refer to it. */
    scheduleKeyDeletion: bindOperation(scheduleKeyDeletionOperation),
    /** Creates a digital signature for a message or message digest by using the private key in an asymmetric signing KMS key. To verify the signature, use the Verify operation, or use the public key in the same asymmetric KMS key outside of KMS. For information about asymmetric KMS keys, see Asymmetric KMS keys in the Key Management Service Developer Guide. */
    sign: bindOperation(signOperation),
    /** Adds or edits tags on a customer managed key. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Deletes tags from a customer managed key. To delete a tag, specify the tag key and the KMS key. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Associates an existing KMS alias with a different KMS key. Each alias is associated with only one KMS key at a time, although a KMS key can have multiple aliases. The alias and the KMS key must be in the same Amazon Web Services account and Region. Success means AWS accepted the request. */
    updateAlias: bindOperation(updateAliasOperation),
    /** Changes the properties of a custom key store. You can use this operation to change the properties of an CloudHSM key store or an external key store. Success means AWS accepted the request. */
    updateCustomKeyStore: bindOperation(updateCustomKeyStoreOperation),
    /** Updates the description of a KMS key. To see the description of a KMS key, use DescribeKey. Success means AWS accepted the request. */
    updateKeyDescription: bindOperation(updateKeyDescriptionOperation),
    /** Changes the primary key of a multi-Region key. Success means AWS accepted the request. */
    updatePrimaryRegion: bindOperation(updatePrimaryRegionOperation),
    /** Verifies a digital signature that was generated by the Sign operation. */
    verify: bindOperation(verifyOperation),
    /** Verifies the hash-based message authentication code (HMAC) for a specified message, HMAC KMS key, and MAC algorithm. To verify the HMAC, VerifyMac computes an HMAC using the message, HMAC KMS key, and MAC algorithm that you specify, and compares the computed HMAC to the HMAC that you specify. If the HMACs are identical, the verification succeeds; otherwise, it fails. Verification indicates that the message hasn't changed since the HMAC was calculated, and the specified key was used to generate and verify the HMAC. */
    verifyMac: bindOperation(verifyMacOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCustomKeyStoresPages: bindOperationPages(
      describeCustomKeyStoresOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAliasesPages: bindOperationPages(listAliasesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGrantsPages: bindOperationPages(listGrantsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listKeyPoliciesPages: bindOperationPages(listKeyPoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listKeyRotationsPages: bindOperationPages(listKeyRotationsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listKeysPages: bindOperationPages(listKeysOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceTagsPages: bindOperationPages(listResourceTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRetirableGrantsPages: bindOperationPages(listRetirableGrantsOperation),
  };
});
