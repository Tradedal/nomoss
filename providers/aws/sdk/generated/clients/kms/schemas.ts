// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^cluster-[2-7a-zA-Z]{11,16}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\/[a-zA-Z0-9\\/_-]+\\/kms\\/xks\\/v\\d{1,2})$|^(\\/kms\\/xks\\/v\\d{1,2})$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(com|eu)\\.amazonaws\\.vpce\\.([a-z]+-){2,3}\\d+\\.vpce-svc-[0-9a-z]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@:/-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_.]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_\\s.-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-z]+-){2,3}\\d+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z2-7]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\/+=]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:[a-z0-9-]+:[a-z0-9-]*:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

export const InvalidArnException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type InvalidArnException = typeof InvalidArnException.Type;

export const NotFoundException = InvalidArnException;

export type NotFoundException = typeof NotFoundException.Type;

export const KMSInvalidStateException = InvalidArnException;

export type KMSInvalidStateException = typeof KMSInvalidStateException.Type;

export const KMSInternalException = InvalidArnException;

export type KMSInternalException = typeof KMSInternalException.Type;

export const DependencyTimeoutException = InvalidArnException;

export type DependencyTimeoutException = typeof DependencyTimeoutException.Type;

export const CloudHsmClusterInvalidConfigurationException = InvalidArnException;

export type CloudHsmClusterInvalidConfigurationException =
  typeof CloudHsmClusterInvalidConfigurationException.Type;

export const CloudHsmClusterNotActiveException = InvalidArnException;

export type CloudHsmClusterNotActiveException =
  typeof CloudHsmClusterNotActiveException.Type;

export const CustomKeyStoreInvalidStateException = InvalidArnException;

export type CustomKeyStoreInvalidStateException =
  typeof CustomKeyStoreInvalidStateException.Type;

export const CustomKeyStoreNotFoundException = InvalidArnException;

export type CustomKeyStoreNotFoundException =
  typeof CustomKeyStoreNotFoundException.Type;

export const InvalidAliasNameException = InvalidArnException;

export type InvalidAliasNameException = typeof InvalidAliasNameException.Type;

export const LimitExceededException = InvalidArnException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const AlreadyExistsException = InvalidArnException;

export type AlreadyExistsException = typeof AlreadyExistsException.Type;

export const CloudHsmClusterInUseException = InvalidArnException;

export type CloudHsmClusterInUseException =
  typeof CloudHsmClusterInUseException.Type;

export const CloudHsmClusterNotFoundException = InvalidArnException;

export type CloudHsmClusterNotFoundException =
  typeof CloudHsmClusterNotFoundException.Type;

export const CustomKeyStoreNameInUseException = InvalidArnException;

export type CustomKeyStoreNameInUseException =
  typeof CustomKeyStoreNameInUseException.Type;

export const IncorrectTrustAnchorException = InvalidArnException;

export type IncorrectTrustAnchorException =
  typeof IncorrectTrustAnchorException.Type;

export const XksProxyIncorrectAuthenticationCredentialException =
  InvalidArnException;

export type XksProxyIncorrectAuthenticationCredentialException =
  typeof XksProxyIncorrectAuthenticationCredentialException.Type;

export const XksProxyInvalidConfigurationException = InvalidArnException;

export type XksProxyInvalidConfigurationException =
  typeof XksProxyInvalidConfigurationException.Type;

export const XksProxyInvalidResponseException = InvalidArnException;

export type XksProxyInvalidResponseException =
  typeof XksProxyInvalidResponseException.Type;

export const XksProxyUriEndpointInUseException = InvalidArnException;

export type XksProxyUriEndpointInUseException =
  typeof XksProxyUriEndpointInUseException.Type;

export const XksProxyUriInUseException = InvalidArnException;

export type XksProxyUriInUseException = typeof XksProxyUriInUseException.Type;

export const XksProxyUriUnreachableException = InvalidArnException;

export type XksProxyUriUnreachableException =
  typeof XksProxyUriUnreachableException.Type;

export const XksProxyVpcEndpointServiceInUseException = InvalidArnException;

export type XksProxyVpcEndpointServiceInUseException =
  typeof XksProxyVpcEndpointServiceInUseException.Type;

export const XksProxyVpcEndpointServiceInvalidConfigurationException =
  InvalidArnException;

export type XksProxyVpcEndpointServiceInvalidConfigurationException =
  typeof XksProxyVpcEndpointServiceInvalidConfigurationException.Type;

export const XksProxyVpcEndpointServiceNotFoundException = InvalidArnException;

export type XksProxyVpcEndpointServiceNotFoundException =
  typeof XksProxyVpcEndpointServiceNotFoundException.Type;

export const InvalidGrantTokenException = InvalidArnException;

export type InvalidGrantTokenException = typeof InvalidGrantTokenException.Type;

export const DisabledException = InvalidArnException;

export type DisabledException = typeof DisabledException.Type;

export const DryRunOperationException = InvalidArnException;

export type DryRunOperationException = typeof DryRunOperationException.Type;

export const MalformedPolicyDocumentException = InvalidArnException;

export type MalformedPolicyDocumentException =
  typeof MalformedPolicyDocumentException.Type;

export const TagException = InvalidArnException;

export type TagException = typeof TagException.Type;

export const UnsupportedOperationException = InvalidArnException;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const XksKeyAlreadyInUseException = InvalidArnException;

export type XksKeyAlreadyInUseException =
  typeof XksKeyAlreadyInUseException.Type;

export const XksKeyInvalidConfigurationException = InvalidArnException;

export type XksKeyInvalidConfigurationException =
  typeof XksKeyInvalidConfigurationException.Type;

export const XksKeyNotFoundException = InvalidArnException;

export type XksKeyNotFoundException = typeof XksKeyNotFoundException.Type;

export const InvalidCiphertextException = InvalidArnException;

export type InvalidCiphertextException = typeof InvalidCiphertextException.Type;

export const InvalidKeyUsageException = InvalidArnException;

export type InvalidKeyUsageException = typeof InvalidKeyUsageException.Type;

export const KeyUnavailableException = InvalidArnException;

export type KeyUnavailableException = typeof KeyUnavailableException.Type;

export const IncorrectKeyException = InvalidArnException;

export type IncorrectKeyException = typeof IncorrectKeyException.Type;

export const CustomKeyStoreHasCMKsException = InvalidArnException;

export type CustomKeyStoreHasCMKsException =
  typeof CustomKeyStoreHasCMKsException.Type;

export const InvalidMarkerException = InvalidArnException;

export type InvalidMarkerException = typeof InvalidMarkerException.Type;

export const ExpiredImportTokenException = InvalidArnException;

export type ExpiredImportTokenException =
  typeof ExpiredImportTokenException.Type;

export const IncorrectKeyMaterialException = InvalidArnException;

export type IncorrectKeyMaterialException =
  typeof IncorrectKeyMaterialException.Type;

export const InvalidImportTokenException = InvalidArnException;

export type InvalidImportTokenException =
  typeof InvalidImportTokenException.Type;

export const InvalidGrantIdException = InvalidArnException;

export type InvalidGrantIdException = typeof InvalidGrantIdException.Type;

export const ConflictException = InvalidArnException;

export type ConflictException = typeof ConflictException.Type;

export const CloudHsmClusterNotRelatedException = InvalidArnException;

export type CloudHsmClusterNotRelatedException =
  typeof CloudHsmClusterNotRelatedException.Type;

export const KMSInvalidSignatureException = InvalidArnException;

export type KMSInvalidSignatureException =
  typeof KMSInvalidSignatureException.Type;

export const KMSInvalidMacException = InvalidArnException;

export type KMSInvalidMacException = typeof KMSInvalidMacException.Type;

export const KeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "KeyIdType" }),
  ),
);

export type KeyIdType = typeof KeyIdType.Type;

export const CustomKeyStoreIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "CustomKeyStoreIdType" }),
  ),
);

export type CustomKeyStoreIdType = typeof CustomKeyStoreIdType.Type;

export const AliasNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "AliasNameType" }),
  ),
);

export type AliasNameType = typeof AliasNameType.Type;

export const CustomKeyStoreNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "CustomKeyStoreNameType" }),
  ),
);

export type CustomKeyStoreNameType = typeof CustomKeyStoreNameType.Type;

export const CloudHsmClusterIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(19),
    isMaxCodePoints(24),
    schemaPattern_2.annotate({ identifier: "CloudHsmClusterIdType" }),
  ),
);

export type CloudHsmClusterIdType = typeof CloudHsmClusterIdType.Type;

export const TrustAnchorCertificateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(5000).annotate({
      identifier: "TrustAnchorCertificateType",
    }),
  ),
);

export type TrustAnchorCertificateType = typeof TrustAnchorCertificateType.Type;

export const KeyStorePasswordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(7),
    isMaxCodePoints(32).annotate({ identifier: "KeyStorePasswordType" }),
  ),
);

export type KeyStorePasswordType = typeof KeyStorePasswordType.Type;

export const CustomKeyStoreType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS_CLOUDHSM"), Literal("EXTERNAL_KEY_STORE")]).annotate({
    identifier: "CustomKeyStoreType",
  }),
);

export type CustomKeyStoreType = typeof CustomKeyStoreType.Type;

export const XksProxyUriEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(10),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "XksProxyUriEndpointType" }),
  ),
);

export type XksProxyUriEndpointType = typeof XksProxyUriEndpointType.Type;

export const XksProxyUriPathType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(10),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "XksProxyUriPathType" }),
  ),
);

export type XksProxyUriPathType = typeof XksProxyUriPathType.Type;

export const XksProxyVpcEndpointServiceNameType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(64),
      schemaPattern_5.annotate({
        identifier: "XksProxyVpcEndpointServiceNameType",
      }),
    ),
  );

export type XksProxyVpcEndpointServiceNameType =
  typeof XksProxyVpcEndpointServiceNameType.Type;

export const AccountIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_6.annotate({ identifier: "AccountIdType" }),
  ),
);

export type AccountIdType = typeof AccountIdType.Type;

export const XksProxyConnectivityType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PUBLIC_ENDPOINT"), Literal("VPC_ENDPOINT_SERVICE")]).annotate(
    { identifier: "XksProxyConnectivityType" },
  ),
);

export type XksProxyConnectivityType = typeof XksProxyConnectivityType.Type;

export const PrincipalIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "PrincipalIdType" }),
  ),
);

export type PrincipalIdType = typeof PrincipalIdType.Type;

export const GrantOperation = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Decrypt"),
    Literal("Encrypt"),
    Literal("GenerateDataKey"),
    Literal("GenerateDataKeyWithoutPlaintext"),
    Literal("ReEncryptFrom"),
    Literal("ReEncryptTo"),
    Literal("Sign"),
    Literal("Verify"),
    Literal("GetPublicKey"),
    Literal("CreateGrant"),
    Literal("RetireGrant"),
    Literal("DescribeKey"),
    Literal("GenerateDataKeyPair"),
    Literal("GenerateDataKeyPairWithoutPlaintext"),
    Literal("GenerateMac"),
    Literal("VerifyMac"),
    Literal("DeriveSharedSecret"),
    Literal("Encapsulate"),
    Literal("Decapsulate"),
  ]).annotate({ identifier: "GrantOperation" }),
);

export type GrantOperation = typeof GrantOperation.Type;

export const GrantTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8192).annotate({ identifier: "GrantTokenType" }),
  ),
);

export type GrantTokenType = typeof GrantTokenType.Type;

export const GrantNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "GrantNameType" }),
  ),
);

export type GrantNameType = typeof GrantNameType.Type;

export const ServicePrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_8.annotate({ identifier: "ServicePrincipalType" }),
  ),
);

export type ServicePrincipalType = typeof ServicePrincipalType.Type;

export const GrantIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "GrantIdType" }),
  ),
);

export type GrantIdType = typeof GrantIdType.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(131072),
    schemaPattern_9.annotate({ identifier: "PolicyType" }),
  ),
);

export type PolicyType = typeof PolicyType.Type;

export const DescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8192).annotate({ identifier: "DescriptionType" }),
  ),
);

export type DescriptionType = typeof DescriptionType.Type;

export const KeyUsageType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SIGN_VERIFY"),
    Literal("ENCRYPT_DECRYPT"),
    Literal("GENERATE_VERIFY_MAC"),
    Literal("KEY_AGREEMENT"),
    Literal("ENCAPSULATE_DECAPSULATE"),
  ]).annotate({ identifier: "KeyUsageType" }),
);

export type KeyUsageType = typeof KeyUsageType.Type;

export const CustomerMasterKeySpec = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RSA_2048"),
    Literal("RSA_3072"),
    Literal("RSA_4096"),
    Literal("ECC_NIST_P256"),
    Literal("ECC_NIST_P384"),
    Literal("ECC_NIST_P521"),
    Literal("ECC_SECG_P256K1"),
    Literal("SYMMETRIC_DEFAULT"),
    Literal("HMAC_224"),
    Literal("HMAC_256"),
    Literal("HMAC_384"),
    Literal("HMAC_512"),
    Literal("SM2"),
  ]).annotate({ identifier: "CustomerMasterKeySpec" }),
);

export type CustomerMasterKeySpec = typeof CustomerMasterKeySpec.Type;

export const KeySpec = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RSA_2048"),
    Literal("RSA_3072"),
    Literal("RSA_4096"),
    Literal("ECC_NIST_P256"),
    Literal("ECC_NIST_P384"),
    Literal("ECC_NIST_P521"),
    Literal("ECC_SECG_P256K1"),
    Literal("SYMMETRIC_DEFAULT"),
    Literal("HMAC_224"),
    Literal("HMAC_256"),
    Literal("HMAC_384"),
    Literal("HMAC_512"),
    Literal("SM2"),
    Literal("ML_DSA_44"),
    Literal("ML_DSA_65"),
    Literal("ML_DSA_87"),
    Literal("ECC_NIST_EDWARDS25519"),
    Literal("ML_KEM_512"),
    Literal("ML_KEM_768"),
    Literal("ML_KEM_1024"),
  ]).annotate({ identifier: "KeySpec" }),
);

export type KeySpec = typeof KeySpec.Type;

export const OriginType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AWS_KMS"),
    Literal("EXTERNAL"),
    Literal("AWS_CLOUDHSM"),
    Literal("EXTERNAL_KEY_STORE"),
  ]).annotate({ identifier: "OriginType" }),
);

export type OriginType = typeof OriginType.Type;

export const XksKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "XksKeyIdType" }),
  ),
);

export type XksKeyIdType = typeof XksKeyIdType.Type;

export const CiphertextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(6144).annotate({ identifier: "CiphertextType" }),
  ),
);

export type CiphertextType = typeof CiphertextType.Type;

export const EncapsulationAlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Literal("ML_KEM").annotate({ identifier: "EncapsulationAlgorithmSpec" }),
);

export type EncapsulationAlgorithmSpec = typeof EncapsulationAlgorithmSpec.Type;

export const PlaintextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "PlaintextType" }),
  ),
);

export type PlaintextType = typeof PlaintextType.Type;

export const EncryptionContextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "EncryptionContextType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EncryptionContextType = typeof EncryptionContextType.Type;

export const EncryptionAlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SYMMETRIC_DEFAULT"),
    Literal("RSAES_OAEP_SHA_1"),
    Literal("RSAES_OAEP_SHA_256"),
    Literal("SM2PKE"),
  ]).annotate({ identifier: "EncryptionAlgorithmSpec" }),
);

export type EncryptionAlgorithmSpec = typeof EncryptionAlgorithmSpec.Type;

export const DryRunModifierType = /* @__PURE__ */ initializeSchema(() =>
  Literal("IGNORE_CIPHERTEXT").annotate({ identifier: "DryRunModifierType" }),
);

export type DryRunModifierType = typeof DryRunModifierType.Type;

export const BackingKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(64),
    isMaxCodePoints(64),
    schemaPattern_11.annotate({ identifier: "BackingKeyIdType" }),
  ),
);

export type BackingKeyIdType = typeof BackingKeyIdType.Type;

export const BackingKeyIdResponseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64),
    schemaPattern_11.annotate({ identifier: "BackingKeyIdResponseType" }),
  ),
);

export type BackingKeyIdResponseType = typeof BackingKeyIdResponseType.Type;

export const KeyAgreementAlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Literal("ECDH").annotate({ identifier: "KeyAgreementAlgorithmSpec" }),
);

export type KeyAgreementAlgorithmSpec = typeof KeyAgreementAlgorithmSpec.Type;

export const PublicKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8192).annotate({ identifier: "PublicKeyType" }),
  ),
);

export type PublicKeyType = typeof PublicKeyType.Type;

export const MarkerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_12.annotate({ identifier: "MarkerType" }),
  ),
);

export type MarkerType = typeof MarkerType.Type;

export const DataKeySpec = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AES_256"), Literal("AES_128")]).annotate({
    identifier: "DataKeySpec",
  }),
);

export type DataKeySpec = typeof DataKeySpec.Type;

export const DataKeyPairSpec = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RSA_2048"),
    Literal("RSA_3072"),
    Literal("RSA_4096"),
    Literal("ECC_NIST_P256"),
    Literal("ECC_NIST_P384"),
    Literal("ECC_NIST_P521"),
    Literal("ECC_SECG_P256K1"),
    Literal("SM2"),
    Literal("ECC_NIST_EDWARDS25519"),
    Literal("ML_KEM_512"),
    Literal("ML_KEM_768"),
    Literal("ML_KEM_1024"),
    Literal("ML_DSA_44"),
    Literal("ML_DSA_65"),
    Literal("ML_DSA_87"),
  ]).annotate({ identifier: "DataKeyPairSpec" }),
);

export type DataKeyPairSpec = typeof DataKeyPairSpec.Type;

export const MacAlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HMAC_SHA_224"),
    Literal("HMAC_SHA_256"),
    Literal("HMAC_SHA_384"),
    Literal("HMAC_SHA_512"),
  ]).annotate({ identifier: "MacAlgorithmSpec" }),
);

export type MacAlgorithmSpec = typeof MacAlgorithmSpec.Type;

export const PolicyNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_13.annotate({ identifier: "PolicyNameType" }),
  ),
);

export type PolicyNameType = typeof PolicyNameType.Type;

export const AlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RSAES_PKCS1_V1_5"),
    Literal("RSAES_OAEP_SHA_1"),
    Literal("RSAES_OAEP_SHA_256"),
    Literal("RSA_AES_KEY_WRAP_SHA_1"),
    Literal("RSA_AES_KEY_WRAP_SHA_256"),
    Literal("SM2PKE"),
  ]).annotate({ identifier: "AlgorithmSpec" }),
);

export type AlgorithmSpec = typeof AlgorithmSpec.Type;

export const WrappingKeySpec = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RSA_2048"),
    Literal("RSA_3072"),
    Literal("RSA_4096"),
    Literal("SM2"),
  ]).annotate({ identifier: "WrappingKeySpec" }),
);

export type WrappingKeySpec = typeof WrappingKeySpec.Type;

export const SigningAlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RSASSA_PSS_SHA_256"),
    Literal("RSASSA_PSS_SHA_384"),
    Literal("RSASSA_PSS_SHA_512"),
    Literal("RSASSA_PKCS1_V1_5_SHA_256"),
    Literal("RSASSA_PKCS1_V1_5_SHA_384"),
    Literal("RSASSA_PKCS1_V1_5_SHA_512"),
    Literal("ECDSA_SHA_256"),
    Literal("ECDSA_SHA_384"),
    Literal("ECDSA_SHA_512"),
    Literal("SM2DSA"),
    Literal("ML_DSA_SHAKE_256"),
    Literal("ED25519_SHA_512"),
    Literal("ED25519_PH_SHA_512"),
  ]).annotate({ identifier: "SigningAlgorithmSpec" }),
);

export type SigningAlgorithmSpec = typeof SigningAlgorithmSpec.Type;

export const ExpirationModelType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("KEY_MATERIAL_EXPIRES"),
    Literal("KEY_MATERIAL_DOES_NOT_EXPIRE"),
  ]).annotate({ identifier: "ExpirationModelType" }),
);

export type ExpirationModelType = typeof ExpirationModelType.Type;

export const ImportType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NEW_KEY_MATERIAL"),
    Literal("EXISTING_KEY_MATERIAL"),
  ]).annotate({ identifier: "ImportType" }),
);

export type ImportType = typeof ImportType.Type;

export const KeyMaterialDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_14.annotate({ identifier: "KeyMaterialDescriptionType" }),
  ),
);

export type KeyMaterialDescriptionType = typeof KeyMaterialDescriptionType.Type;

export const IncludeKeyMaterial = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALL_KEY_MATERIAL"), Literal("ROTATIONS_ONLY")]).annotate({
    identifier: "IncludeKeyMaterial",
  }),
);

export type IncludeKeyMaterial = typeof IncludeKeyMaterial.Type;

export const ResourceOwnerType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SELF"), Literal("OTHER_ACCOUNTS_VIA_RAM")]).annotate({
    identifier: "ResourceOwnerType",
  }),
);

export type ResourceOwnerType = typeof ResourceOwnerType.Type;

export const RegionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_15.annotate({ identifier: "RegionType" }),
  ),
);

export type RegionType = typeof RegionType.Type;

export const KeyState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Creating"),
    Literal("Enabled"),
    Literal("Disabled"),
    Literal("PendingDeletion"),
    Literal("PendingImport"),
    Literal("PendingReplicaDeletion"),
    Literal("Unavailable"),
    Literal("Updating"),
  ]).annotate({ identifier: "KeyState" }),
);

export type KeyState = typeof KeyState.Type;

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RAW"),
    Literal("DIGEST"),
    Literal("EXTERNAL_MU"),
    Literal("PRE_HASH"),
  ]).annotate({ identifier: "MessageType" }),
);

export type MessageType = typeof MessageType.Type;

export const TagKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKeyType" }),
  ),
);

export type TagKeyType = typeof TagKeyType.Type;

export const XksProxyAuthenticationAccessKeyIdType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(20),
      isMaxCodePoints(30),
      schemaPattern_16.annotate({
        identifier: "XksProxyAuthenticationAccessKeyIdType",
      }),
    ),
  );

export type XksProxyAuthenticationAccessKeyIdType =
  typeof XksProxyAuthenticationAccessKeyIdType.Type;

export const XksProxyAuthenticationRawSecretAccessKeyType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(43),
      isMaxCodePoints(64),
      schemaPattern_17.annotate({
        identifier: "XksProxyAuthenticationRawSecretAccessKeyType",
      }),
    ),
  );

export type XksProxyAuthenticationRawSecretAccessKeyType =
  typeof XksProxyAuthenticationRawSecretAccessKeyType.Type;

export const GrantConstraintSourceArnType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(512),
      schemaPattern_18.annotate({ identifier: "GrantConstraintSourceArnType" }),
    ),
);

export type GrantConstraintSourceArnType =
  typeof GrantConstraintSourceArnType.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValueType" }),
  ),
);

export type TagValueType = typeof TagValueType.Type;

export const ArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048).annotate({ identifier: "ArnType" }),
  ),
);

export type ArnType = typeof ArnType.Type;

export const KeyManagerType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS"), Literal("CUSTOMER")]).annotate({
    identifier: "KeyManagerType",
  }),
);

export type KeyManagerType = typeof KeyManagerType.Type;

export const KeyEncryptionMechanism = /* @__PURE__ */ initializeSchema(() =>
  Literal("RSAES_OAEP_SHA_256").annotate({
    identifier: "KeyEncryptionMechanism",
  }),
);

export type KeyEncryptionMechanism = typeof KeyEncryptionMechanism.Type;

export const AttestationDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(262144).annotate({ identifier: "AttestationDocumentType" }),
  ),
);

export type AttestationDocumentType = typeof AttestationDocumentType.Type;

export const ConnectionStateType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CONNECTED"),
    Literal("CONNECTING"),
    Literal("FAILED"),
    Literal("DISCONNECTED"),
    Literal("DISCONNECTING"),
  ]).annotate({ identifier: "ConnectionStateType" }),
);

export type ConnectionStateType = typeof ConnectionStateType.Type;

export const ConnectionErrorCodeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INVALID_CREDENTIALS"),
    Literal("CLUSTER_NOT_FOUND"),
    Literal("NETWORK_ERRORS"),
    Literal("INTERNAL_ERROR"),
    Literal("INSUFFICIENT_CLOUDHSM_HSMS"),
    Literal("USER_LOCKED_OUT"),
    Literal("USER_NOT_FOUND"),
    Literal("USER_LOGGED_IN"),
    Literal("SUBNET_NOT_FOUND"),
    Literal("INSUFFICIENT_FREE_ADDRESSES_IN_SUBNET"),
    Literal("XKS_PROXY_ACCESS_DENIED"),
    Literal("XKS_PROXY_NOT_REACHABLE"),
    Literal("XKS_VPC_ENDPOINT_SERVICE_NOT_FOUND"),
    Literal("XKS_PROXY_INVALID_RESPONSE"),
    Literal("XKS_PROXY_INVALID_CONFIGURATION"),
    Literal("XKS_VPC_ENDPOINT_SERVICE_INVALID_CONFIGURATION"),
    Literal("XKS_PROXY_TIMED_OUT"),
    Literal("XKS_PROXY_INVALID_TLS_CONFIGURATION"),
  ]).annotate({ identifier: "ConnectionErrorCodeType" }),
);

export type ConnectionErrorCodeType = typeof ConnectionErrorCodeType.Type;

export const KeyLastUsageTrackingOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("Decrypt"),
      Literal("DeriveSharedSecret"),
      Literal("Encrypt"),
      Literal("GenerateDataKey"),
      Literal("GenerateDataKeyPair"),
      Literal("GenerateDataKeyPairWithoutPlaintext"),
      Literal("GenerateDataKeyWithoutPlaintext"),
      Literal("GenerateMac"),
      Literal("ReEncrypt"),
      Literal("Sign"),
      Literal("Verify"),
      Literal("VerifyMac"),
      Literal("Encapsulate"),
      Literal("Decapsulate"),
    ]).annotate({ identifier: "KeyLastUsageTrackingOperation" }),
);

export type KeyLastUsageTrackingOperation =
  typeof KeyLastUsageTrackingOperation.Type;

export const ImportState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IMPORTED"), Literal("PENDING_IMPORT")]).annotate({
    identifier: "ImportState",
  }),
);

export type ImportState = typeof ImportState.Type;

export const KeyMaterialState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NON_CURRENT"),
    Literal("CURRENT"),
    Literal("PENDING_ROTATION"),
    Literal("PENDING_MULTI_REGION_IMPORT_AND_ROTATION"),
  ]).annotate({ identifier: "KeyMaterialState" }),
);

export type KeyMaterialState = typeof KeyMaterialState.Type;

export const RotationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AUTOMATIC"), Literal("ON_DEMAND")]).annotate({
    identifier: "RotationType",
  }),
);

export type RotationType = typeof RotationType.Type;

export const MultiRegionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PRIMARY"), Literal("REPLICA")]).annotate({
    identifier: "MultiRegionKeyType",
  }),
);

export type MultiRegionKeyType = typeof MultiRegionKeyType.Type;

export const CancelKeyDeletionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
  }),
);

export type CancelKeyDeletionRequest = typeof CancelKeyDeletionRequest.Type;

export const CancelKeyDeletionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
  }),
);

export type CancelKeyDeletionResponse = typeof CancelKeyDeletionResponse.Type;

export const DisableKeyRequest = CancelKeyDeletionRequest;

export type DisableKeyRequest = typeof DisableKeyRequest.Type;

export const DisableKeyRotationRequest = CancelKeyDeletionRequest;

export type DisableKeyRotationRequest = typeof DisableKeyRotationRequest.Type;

export const EnableKeyRequest = CancelKeyDeletionRequest;

export type EnableKeyRequest = typeof EnableKeyRequest.Type;

export const EnableKeyRotationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    RotationPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(90).annotate({
          expected: "a value greater than or equal to 90",
        }),
        isLessThanOrEqualTo(2560).annotate({
          expected: "a value less than or equal to 2560",
        }),
      ),
    ),
  }),
);

export type EnableKeyRotationRequest = typeof EnableKeyRotationRequest.Type;

export const GetKeyLastUsageRequest = CancelKeyDeletionRequest;

export type GetKeyLastUsageRequest = typeof GetKeyLastUsageRequest.Type;

export const GetKeyRotationStatusRequest = CancelKeyDeletionRequest;

export type GetKeyRotationStatusRequest =
  typeof GetKeyRotationStatusRequest.Type;

export const GetKeyRotationStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyRotationEnabled: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      KeyId: optionalKey(KeyIdType),
      RotationPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(90).annotate({
            expected: "a value greater than or equal to 90",
          }),
          isLessThanOrEqualTo(2560).annotate({
            expected: "a value less than or equal to 2560",
          }),
        ),
      ),
      NextRotationDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      OnDemandRotationStartDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type GetKeyRotationStatusResponse =
  typeof GetKeyRotationStatusResponse.Type;

export const RotateKeyOnDemandRequest = CancelKeyDeletionRequest;

export type RotateKeyOnDemandRequest = typeof RotateKeyOnDemandRequest.Type;

export const RotateKeyOnDemandResponse = CancelKeyDeletionResponse;

export type RotateKeyOnDemandResponse = typeof RotateKeyOnDemandResponse.Type;

export const ScheduleKeyDeletionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    PendingWindowInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
  }),
);

export type ScheduleKeyDeletionRequest = typeof ScheduleKeyDeletionRequest.Type;

export const ConnectCustomKeyStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustomKeyStoreId: CustomKeyStoreIdType,
    }),
);

export type ConnectCustomKeyStoreRequest =
  typeof ConnectCustomKeyStoreRequest.Type;

export const CreateCustomKeyStoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustomKeyStoreId: optionalKey(CustomKeyStoreIdType),
    }),
);

export type CreateCustomKeyStoreResponse =
  typeof CreateCustomKeyStoreResponse.Type;

export const DeleteCustomKeyStoreRequest = ConnectCustomKeyStoreRequest;

export type DeleteCustomKeyStoreRequest =
  typeof DeleteCustomKeyStoreRequest.Type;

export const DisconnectCustomKeyStoreRequest = ConnectCustomKeyStoreRequest;

export type DisconnectCustomKeyStoreRequest =
  typeof DisconnectCustomKeyStoreRequest.Type;

export const CreateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasName: AliasNameType,
    TargetKeyId: KeyIdType,
  }),
);

export type CreateAliasRequest = typeof CreateAliasRequest.Type;

export const DeleteAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasName: AliasNameType,
  }),
);

export type DeleteAliasRequest = typeof DeleteAliasRequest.Type;

export const UpdateAliasRequest = CreateAliasRequest;

export type UpdateAliasRequest = typeof UpdateAliasRequest.Type;

export const DescribeKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
  }),
);

export type DescribeKeyRequest = typeof DescribeKeyRequest.Type;

export const GetPublicKeyRequest = DescribeKeyRequest;

export type GetPublicKeyRequest = typeof GetPublicKeyRequest.Type;

export const CreateGrantResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GrantToken: optionalKey(GrantTokenType),
    GrantId: optionalKey(GrantIdType),
  }),
);

export type CreateGrantResponse = typeof CreateGrantResponse.Type;

export const RetireGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GrantToken: optionalKey(GrantTokenType),
    KeyId: optionalKey(KeyIdType),
    GrantId: optionalKey(GrantIdType),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type RetireGrantRequest = typeof RetireGrantRequest.Type;

export const RevokeGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    GrantId: GrantIdType,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type RevokeGrantRequest = typeof RevokeGrantRequest.Type;

export const UpdateKeyDescriptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyId: KeyIdType,
      Description: DescriptionType,
    }),
);

export type UpdateKeyDescriptionRequest =
  typeof UpdateKeyDescriptionRequest.Type;

export const XksKeyConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(XksKeyIdType),
  }).annotate({ identifier: "XksKeyConfigurationType" }),
);

export type XksKeyConfigurationType = typeof XksKeyConfigurationType.Type;

export const DecapsulateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    SharedSecretCiphertextBlob: CiphertextType,
    EncapsulationAlgorithm: EncapsulationAlgorithmSpec,
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DecapsulateRequest = typeof DecapsulateRequest.Type;

export const EncapsulateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    EncapsulationAlgorithm: EncapsulationAlgorithmSpec,
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type EncapsulateRequest = typeof EncapsulateRequest.Type;

export const DecapsulateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    SharedSecret: optionalKey(PlaintextType),
    EncapsulationAlgorithm: optionalKey(EncapsulationAlgorithmSpec),
  }),
);

export type DecapsulateResponse = typeof DecapsulateResponse.Type;

export const EncapsulateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    SharedSecret: optionalKey(PlaintextType),
    SharedSecretCiphertextBlob: optionalKey(CiphertextType),
    EncapsulationAlgorithm: optionalKey(EncapsulationAlgorithmSpec),
  }),
);

export type EncapsulateResponse = typeof EncapsulateResponse.Type;

export const GenerateRandomResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Plaintext: optionalKey(PlaintextType),
    CiphertextForRecipient: optionalKey(CiphertextType),
  }),
);

export type GenerateRandomResponse = typeof GenerateRandomResponse.Type;

export const GetParametersForImportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyId: optionalKey(KeyIdType),
      ImportToken: optionalKey(CiphertextType),
      PublicKey: optionalKey(PlaintextType),
      ParametersValidTo: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type GetParametersForImportResponse =
  typeof GetParametersForImportResponse.Type;

export const EncryptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    Plaintext: PlaintextType,
    EncryptionContext: optionalKey(EncryptionContextType),
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    EncryptionAlgorithm: optionalKey(EncryptionAlgorithmSpec),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type EncryptRequest = typeof EncryptRequest.Type;

export const EncryptResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CiphertextBlob: optionalKey(CiphertextType),
    KeyId: optionalKey(KeyIdType),
    EncryptionAlgorithm: optionalKey(EncryptionAlgorithmSpec),
  }),
);

export type EncryptResponse = typeof EncryptResponse.Type;

export const ReEncryptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CiphertextBlob: optionalKey(CiphertextType),
    SourceEncryptionContext: optionalKey(EncryptionContextType),
    SourceKeyId: optionalKey(KeyIdType),
    DestinationKeyId: KeyIdType,
    DestinationEncryptionContext: optionalKey(EncryptionContextType),
    SourceEncryptionAlgorithm: optionalKey(EncryptionAlgorithmSpec),
    DestinationEncryptionAlgorithm: optionalKey(EncryptionAlgorithmSpec),
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    DryRun: optionalKey(Schema_Boolean),
    DryRunModifiers: optionalKey(Schema_Array(DryRunModifierType)),
  }),
);

export type ReEncryptRequest = typeof ReEncryptRequest.Type;

export const DecryptResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    Plaintext: optionalKey(PlaintextType),
    EncryptionAlgorithm: optionalKey(EncryptionAlgorithmSpec),
    CiphertextForRecipient: optionalKey(CiphertextType),
    KeyMaterialId: optionalKey(BackingKeyIdType),
  }),
);

export type DecryptResponse = typeof DecryptResponse.Type;

export const DeleteImportedKeyMaterialRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyId: KeyIdType,
      KeyMaterialId: optionalKey(BackingKeyIdType),
    }),
  );

export type DeleteImportedKeyMaterialRequest =
  typeof DeleteImportedKeyMaterialRequest.Type;

export const GenerateDataKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CiphertextBlob: optionalKey(CiphertextType),
    Plaintext: optionalKey(PlaintextType),
    KeyId: optionalKey(KeyIdType),
    CiphertextForRecipient: optionalKey(CiphertextType),
    KeyMaterialId: optionalKey(BackingKeyIdType),
  }),
);

export type GenerateDataKeyResponse = typeof GenerateDataKeyResponse.Type;

export const GenerateDataKeyWithoutPlaintextResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CiphertextBlob: optionalKey(CiphertextType),
      KeyId: optionalKey(KeyIdType),
      KeyMaterialId: optionalKey(BackingKeyIdType),
    }),
  );

export type GenerateDataKeyWithoutPlaintextResponse =
  typeof GenerateDataKeyWithoutPlaintextResponse.Type;

export const ImportKeyMaterialResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    KeyMaterialId: optionalKey(BackingKeyIdType),
  }),
);

export type ImportKeyMaterialResponse = typeof ImportKeyMaterialResponse.Type;

export const ReEncryptResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CiphertextBlob: optionalKey(CiphertextType),
    SourceKeyId: optionalKey(KeyIdType),
    KeyId: optionalKey(KeyIdType),
    SourceEncryptionAlgorithm: optionalKey(EncryptionAlgorithmSpec),
    DestinationEncryptionAlgorithm: optionalKey(EncryptionAlgorithmSpec),
    SourceKeyMaterialId: optionalKey(BackingKeyIdType),
    DestinationKeyMaterialId: optionalKey(BackingKeyIdType),
  }),
);

export type ReEncryptResponse = typeof ReEncryptResponse.Type;

export const DeleteImportedKeyMaterialResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyId: optionalKey(KeyIdType),
      KeyMaterialId: optionalKey(BackingKeyIdResponseType),
    }),
  );

export type DeleteImportedKeyMaterialResponse =
  typeof DeleteImportedKeyMaterialResponse.Type;

export const DeriveSharedSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    SharedSecret: optionalKey(PlaintextType),
    CiphertextForRecipient: optionalKey(CiphertextType),
    KeyAgreementAlgorithm: optionalKey(KeyAgreementAlgorithmSpec),
    KeyOrigin: optionalKey(OriginType),
  }),
);

export type DeriveSharedSecretResponse = typeof DeriveSharedSecretResponse.Type;

export const DescribeCustomKeyStoresRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustomKeyStoreId: optionalKey(CustomKeyStoreIdType),
      CustomKeyStoreName: optionalKey(CustomKeyStoreNameType),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: optionalKey(MarkerType),
    }),
);

export type DescribeCustomKeyStoresRequest =
  typeof DescribeCustomKeyStoresRequest.Type;

export const ListAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: optionalKey(MarkerType),
  }),
);

export type ListAliasesRequest = typeof ListAliasesRequest.Type;

export const ListGrantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: optionalKey(MarkerType),
    KeyId: KeyIdType,
    GrantId: optionalKey(GrantIdType),
    GranteePrincipal: optionalKey(PrincipalIdType),
    GranteeServicePrincipal: optionalKey(ServicePrincipalType),
  }),
);

export type ListGrantsRequest = typeof ListGrantsRequest.Type;

export const ListKeyPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: optionalKey(MarkerType),
  }),
);

export type ListKeyPoliciesRequest = typeof ListKeyPoliciesRequest.Type;

export const ListResourceTagsRequest = ListKeyPoliciesRequest;

export type ListResourceTagsRequest = typeof ListResourceTagsRequest.Type;

export const ListRetirableGrantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: optionalKey(MarkerType),
    RetiringPrincipal: optionalKey(PrincipalIdType),
    RetiringServicePrincipal: optionalKey(ServicePrincipalType),
  }),
);

export type ListRetirableGrantsRequest = typeof ListRetirableGrantsRequest.Type;

export const GenerateDataKeyWithoutPlaintextRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyId: KeyIdType,
      EncryptionContext: optionalKey(EncryptionContextType),
      KeySpec: optionalKey(DataKeySpec),
      NumberOfBytes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
      GrantTokens: optionalKey(
        Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GenerateDataKeyWithoutPlaintextRequest =
  typeof GenerateDataKeyWithoutPlaintextRequest.Type;

export const GenerateDataKeyPairResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PrivateKeyCiphertextBlob: optionalKey(CiphertextType),
      PrivateKeyPlaintext: optionalKey(PlaintextType),
      PublicKey: optionalKey(PublicKeyType),
      KeyId: optionalKey(KeyIdType),
      KeyPairSpec: optionalKey(DataKeyPairSpec),
      CiphertextForRecipient: optionalKey(CiphertextType),
      KeyMaterialId: optionalKey(BackingKeyIdType),
    }),
);

export type GenerateDataKeyPairResponse =
  typeof GenerateDataKeyPairResponse.Type;

export const GenerateDataKeyPairWithoutPlaintextRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EncryptionContext: optionalKey(EncryptionContextType),
      KeyId: KeyIdType,
      KeyPairSpec: DataKeyPairSpec,
      GrantTokens: optionalKey(
        Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GenerateDataKeyPairWithoutPlaintextRequest =
  typeof GenerateDataKeyPairWithoutPlaintextRequest.Type;

export const GenerateDataKeyPairWithoutPlaintextResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PrivateKeyCiphertextBlob: optionalKey(CiphertextType),
      PublicKey: optionalKey(PublicKeyType),
      KeyId: optionalKey(KeyIdType),
      KeyPairSpec: optionalKey(DataKeyPairSpec),
      KeyMaterialId: optionalKey(BackingKeyIdType),
    }),
  );

export type GenerateDataKeyPairWithoutPlaintextResponse =
  typeof GenerateDataKeyPairWithoutPlaintextResponse.Type;

export const GenerateMacRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: PlaintextType,
    KeyId: KeyIdType,
    MacAlgorithm: MacAlgorithmSpec,
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type GenerateMacRequest = typeof GenerateMacRequest.Type;

export const GenerateMacResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mac: optionalKey(CiphertextType),
    MacAlgorithm: optionalKey(MacAlgorithmSpec),
    KeyId: optionalKey(KeyIdType),
  }),
);

export type GenerateMacResponse = typeof GenerateMacResponse.Type;

export const VerifyMacRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: PlaintextType,
    KeyId: KeyIdType,
    MacAlgorithm: MacAlgorithmSpec,
    Mac: CiphertextType,
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type VerifyMacRequest = typeof VerifyMacRequest.Type;

export const VerifyMacResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    MacValid: optionalKey(Schema_Boolean.annotate({ default: false })),
    MacAlgorithm: optionalKey(MacAlgorithmSpec),
  }),
);

export type VerifyMacResponse = typeof VerifyMacResponse.Type;

export const GetKeyPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    PolicyName: optionalKey(PolicyNameType),
  }),
);

export type GetKeyPolicyRequest = typeof GetKeyPolicyRequest.Type;

export const GetKeyPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Policy: optionalKey(PolicyType),
    PolicyName: optionalKey(PolicyNameType),
  }),
);

export type GetKeyPolicyResponse = typeof GetKeyPolicyResponse.Type;

export const ListKeyPoliciesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyNames: optionalKey(Schema_Array(PolicyNameType)),
    NextMarker: optionalKey(MarkerType),
    Truncated: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type ListKeyPoliciesResponse = typeof ListKeyPoliciesResponse.Type;

export const PutKeyPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    PolicyName: optionalKey(PolicyNameType),
    Policy: PolicyType,
    BypassPolicyLockoutSafetyCheck: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type PutKeyPolicyRequest = typeof PutKeyPolicyRequest.Type;

export const GetParametersForImportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyId: KeyIdType,
      WrappingAlgorithm: AlgorithmSpec,
      WrappingKeySpec: WrappingKeySpec,
    }),
);

export type GetParametersForImportRequest =
  typeof GetParametersForImportRequest.Type;

export const GetPublicKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    PublicKey: optionalKey(PublicKeyType),
    CustomerMasterKeySpec: optionalKey(CustomerMasterKeySpec),
    KeySpec: optionalKey(KeySpec),
    KeyUsage: optionalKey(KeyUsageType),
    EncryptionAlgorithms: optionalKey(Schema_Array(EncryptionAlgorithmSpec)),
    SigningAlgorithms: optionalKey(Schema_Array(SigningAlgorithmSpec)),
    KeyAgreementAlgorithms: optionalKey(
      Schema_Array(KeyAgreementAlgorithmSpec),
    ),
    EncapsulationAlgorithms: optionalKey(
      Schema_Array(EncapsulationAlgorithmSpec),
    ),
  }),
);

export type GetPublicKeyResponse = typeof GetPublicKeyResponse.Type;

export const SignResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    Signature: optionalKey(CiphertextType),
    SigningAlgorithm: optionalKey(SigningAlgorithmSpec),
  }),
);

export type SignResponse = typeof SignResponse.Type;

export const VerifyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    SignatureValid: optionalKey(Schema_Boolean.annotate({ default: false })),
    SigningAlgorithm: optionalKey(SigningAlgorithmSpec),
  }),
);

export type VerifyResponse = typeof VerifyResponse.Type;

export const ImportKeyMaterialRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    ImportToken: CiphertextType,
    EncryptedKeyMaterial: CiphertextType,
    ValidTo: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpirationModel: optionalKey(ExpirationModelType),
    ImportType: optionalKey(ImportType),
    KeyMaterialDescription: optionalKey(KeyMaterialDescriptionType),
    KeyMaterialId: optionalKey(BackingKeyIdType),
  }),
);

export type ImportKeyMaterialRequest = typeof ImportKeyMaterialRequest.Type;

export const ListKeyRotationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    IncludeKeyMaterial: optionalKey(IncludeKeyMaterial),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: optionalKey(MarkerType),
  }),
);

export type ListKeyRotationsRequest = typeof ListKeyRotationsRequest.Type;

export const ListKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: optionalKey(MarkerType),
    ResourceOwners: optionalKey(
      Schema_Array(ResourceOwnerType).check(isMinLength(1), isMaxLength(2)),
    ),
  }),
);

export type ListKeysRequest = typeof ListKeysRequest.Type;

export const UpdatePrimaryRegionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    PrimaryRegion: RegionType,
  }),
);

export type UpdatePrimaryRegionRequest = typeof UpdatePrimaryRegionRequest.Type;

export const ScheduleKeyDeletionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyId: optionalKey(KeyIdType),
      DeletionDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      KeyState: optionalKey(KeyState),
      PendingWindowInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(365).annotate({
            expected: "a value less than or equal to 365",
          }),
        ),
      ),
    }),
);

export type ScheduleKeyDeletionResponse =
  typeof ScheduleKeyDeletionResponse.Type;

export const SignRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    Message: PlaintextType,
    MessageType: optionalKey(MessageType),
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    SigningAlgorithm: SigningAlgorithmSpec,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type SignRequest = typeof SignRequest.Type;

export const VerifyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    Message: PlaintextType,
    MessageType: optionalKey(MessageType),
    Signature: CiphertextType,
    SigningAlgorithm: SigningAlgorithmSpec,
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type VerifyRequest = typeof VerifyRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    TagKeys: Schema_Array(TagKeyType),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const XksProxyConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Connectivity: optionalKey(XksProxyConnectivityType),
    AccessKeyId: optionalKey(XksProxyAuthenticationAccessKeyIdType),
    UriEndpoint: optionalKey(XksProxyUriEndpointType),
    UriPath: optionalKey(XksProxyUriPathType),
    VpcEndpointServiceName: optionalKey(XksProxyVpcEndpointServiceNameType),
    VpcEndpointServiceOwner: optionalKey(AccountIdType),
  }).annotate({ identifier: "XksProxyConfigurationType" }),
);

export type XksProxyConfigurationType = typeof XksProxyConfigurationType.Type;

export const XksProxyAuthenticationCredentialType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessKeyId: XksProxyAuthenticationAccessKeyIdType,
      RawSecretAccessKey: XksProxyAuthenticationRawSecretAccessKeyType,
    }).annotate({ identifier: "XksProxyAuthenticationCredentialType" }),
  );

export type XksProxyAuthenticationCredentialType =
  typeof XksProxyAuthenticationCredentialType.Type;

export const GrantConstraints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EncryptionContextSubset: optionalKey(EncryptionContextType),
    EncryptionContextEquals: optionalKey(EncryptionContextType),
    SourceArn: optionalKey(GrantConstraintSourceArnType),
  }).annotate({ identifier: "GrantConstraints" }),
);

export type GrantConstraints = typeof GrantConstraints.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagKey: TagKeyType,
    TagValue: TagValueType,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AliasListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasName: optionalKey(AliasNameType),
    AliasArn: optionalKey(ArnType),
    TargetKeyId: optionalKey(KeyIdType),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AliasListEntry" }),
);

export type AliasListEntry = typeof AliasListEntry.Type;

export const KeyListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    KeyArn: optionalKey(ArnType),
  }).annotate({ identifier: "KeyListEntry" }),
);

export type KeyListEntry = typeof KeyListEntry.Type;

export const MultiRegionKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(ArnType),
    Region: optionalKey(RegionType),
  }).annotate({ identifier: "MultiRegionKey" }),
);

export type MultiRegionKey = typeof MultiRegionKey.Type;

export const RecipientInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyEncryptionAlgorithm: optionalKey(KeyEncryptionMechanism),
    AttestationDocument: optionalKey(AttestationDocumentType),
  }).annotate({ identifier: "RecipientInfo" }),
);

export type RecipientInfo = typeof RecipientInfo.Type;

export const KeyLastUsageData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Operation: optionalKey(KeyLastUsageTrackingOperation),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CloudTrailEventId: optionalKey(Schema_String),
    KmsRequestId: optionalKey(Schema_String),
  }).annotate({ identifier: "KeyLastUsageData" }),
);

export type KeyLastUsageData = typeof KeyLastUsageData.Type;

export const RotationsListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    KeyMaterialId: optionalKey(BackingKeyIdType),
    KeyMaterialDescription: optionalKey(KeyMaterialDescriptionType),
    ImportState: optionalKey(ImportState),
    KeyMaterialState: optionalKey(KeyMaterialState),
    ExpirationModel: optionalKey(ExpirationModelType),
    ValidTo: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RotationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RotationType: optionalKey(RotationType),
  }).annotate({ identifier: "RotationsListEntry" }),
);

export type RotationsListEntry = typeof RotationsListEntry.Type;

export const CustomKeyStoresListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CustomKeyStoreId: optionalKey(CustomKeyStoreIdType),
    CustomKeyStoreName: optionalKey(CustomKeyStoreNameType),
    CloudHsmClusterId: optionalKey(CloudHsmClusterIdType),
    TrustAnchorCertificate: optionalKey(TrustAnchorCertificateType),
    ConnectionState: optionalKey(ConnectionStateType),
    ConnectionErrorCode: optionalKey(ConnectionErrorCodeType),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CustomKeyStoreType: optionalKey(CustomKeyStoreType),
    XksProxyConfiguration: optionalKey(XksProxyConfigurationType),
  }).annotate({ identifier: "CustomKeyStoresListEntry" }),
);

export type CustomKeyStoresListEntry = typeof CustomKeyStoresListEntry.Type;

export const CreateCustomKeyStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustomKeyStoreName: CustomKeyStoreNameType,
      CloudHsmClusterId: optionalKey(CloudHsmClusterIdType),
      TrustAnchorCertificate: optionalKey(TrustAnchorCertificateType),
      KeyStorePassword: optionalKey(KeyStorePasswordType),
      CustomKeyStoreType: optionalKey(CustomKeyStoreType),
      XksProxyUriEndpoint: optionalKey(XksProxyUriEndpointType),
      XksProxyUriPath: optionalKey(XksProxyUriPathType),
      XksProxyVpcEndpointServiceName: optionalKey(
        XksProxyVpcEndpointServiceNameType,
      ),
      XksProxyVpcEndpointServiceOwner: optionalKey(AccountIdType),
      XksProxyAuthenticationCredential: optionalKey(
        XksProxyAuthenticationCredentialType,
      ),
      XksProxyConnectivity: optionalKey(XksProxyConnectivityType),
    }),
);

export type CreateCustomKeyStoreRequest =
  typeof CreateCustomKeyStoreRequest.Type;

export const UpdateCustomKeyStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustomKeyStoreId: CustomKeyStoreIdType,
      NewCustomKeyStoreName: optionalKey(CustomKeyStoreNameType),
      KeyStorePassword: optionalKey(KeyStorePasswordType),
      CloudHsmClusterId: optionalKey(CloudHsmClusterIdType),
      XksProxyUriEndpoint: optionalKey(XksProxyUriEndpointType),
      XksProxyUriPath: optionalKey(XksProxyUriPathType),
      XksProxyVpcEndpointServiceName: optionalKey(
        XksProxyVpcEndpointServiceNameType,
      ),
      XksProxyVpcEndpointServiceOwner: optionalKey(AccountIdType),
      XksProxyAuthenticationCredential: optionalKey(
        XksProxyAuthenticationCredentialType,
      ),
      XksProxyConnectivity: optionalKey(XksProxyConnectivityType),
    }),
);

export type UpdateCustomKeyStoreRequest =
  typeof UpdateCustomKeyStoreRequest.Type;

export const CreateGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    GranteePrincipal: optionalKey(PrincipalIdType),
    RetiringPrincipal: optionalKey(PrincipalIdType),
    Operations: Schema_Array(GrantOperation),
    Constraints: optionalKey(GrantConstraints),
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    Name: optionalKey(GrantNameType),
    DryRun: optionalKey(Schema_Boolean),
    GranteeServicePrincipal: optionalKey(ServicePrincipalType),
    RetiringServicePrincipal: optionalKey(ServicePrincipalType),
  }),
);

export type CreateGrantRequest = typeof CreateGrantRequest.Type;

export const GrantListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    GrantId: optionalKey(GrantIdType),
    Name: optionalKey(GrantNameType),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    GranteePrincipal: optionalKey(PrincipalIdType),
    RetiringPrincipal: optionalKey(PrincipalIdType),
    IssuingAccount: optionalKey(PrincipalIdType),
    Operations: optionalKey(Schema_Array(GrantOperation)),
    Constraints: optionalKey(GrantConstraints),
    GranteeServicePrincipal: optionalKey(ServicePrincipalType),
    RetiringServicePrincipal: optionalKey(ServicePrincipalType),
  }).annotate({ identifier: "GrantListEntry" }),
);

export type GrantListEntry = typeof GrantListEntry.Type;

export const CreateKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Policy: optionalKey(PolicyType),
    Description: optionalKey(DescriptionType),
    KeyUsage: optionalKey(KeyUsageType),
    CustomerMasterKeySpec: optionalKey(CustomerMasterKeySpec),
    KeySpec: optionalKey(KeySpec),
    Origin: optionalKey(OriginType),
    CustomKeyStoreId: optionalKey(CustomKeyStoreIdType),
    BypassPolicyLockoutSafetyCheck: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Tags: optionalKey(Schema_Array(Tag)),
    MultiRegion: optionalKey(Schema_Boolean),
    XksKeyId: optionalKey(XksKeyIdType),
  }),
);

export type CreateKeyRequest = typeof CreateKeyRequest.Type;

export const ListResourceTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(Schema_Array(Tag)),
    NextMarker: optionalKey(MarkerType),
    Truncated: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type ListResourceTagsResponse = typeof ListResourceTagsResponse.Type;

export const ReplicateKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    ReplicaRegion: RegionType,
    Policy: optionalKey(PolicyType),
    BypassPolicyLockoutSafetyCheck: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Description: optionalKey(DescriptionType),
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type ReplicateKeyRequest = typeof ReplicateKeyRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListAliasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Aliases: optionalKey(Schema_Array(AliasListEntry)),
    NextMarker: optionalKey(MarkerType),
    Truncated: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type ListAliasesResponse = typeof ListAliasesResponse.Type;

export const ListKeysResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Keys: optionalKey(Schema_Array(KeyListEntry)),
    NextMarker: optionalKey(MarkerType),
    Truncated: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type ListKeysResponse = typeof ListKeysResponse.Type;

export const MultiRegionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MultiRegionKeyType: optionalKey(MultiRegionKeyType),
    PrimaryKey: optionalKey(MultiRegionKey),
    ReplicaKeys: optionalKey(Schema_Array(MultiRegionKey)),
  }).annotate({ identifier: "MultiRegionConfiguration" }),
);

export type MultiRegionConfiguration = typeof MultiRegionConfiguration.Type;

export const DecryptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CiphertextBlob: optionalKey(CiphertextType),
    EncryptionContext: optionalKey(EncryptionContextType),
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    KeyId: optionalKey(KeyIdType),
    EncryptionAlgorithm: optionalKey(EncryptionAlgorithmSpec),
    Recipient: optionalKey(RecipientInfo),
    DryRun: optionalKey(Schema_Boolean),
    DryRunModifiers: optionalKey(Schema_Array(DryRunModifierType)),
  }),
);

export type DecryptRequest = typeof DecryptRequest.Type;

export const DeriveSharedSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    KeyAgreementAlgorithm: KeyAgreementAlgorithmSpec,
    PublicKey: PublicKeyType,
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    DryRun: optionalKey(Schema_Boolean),
    Recipient: optionalKey(RecipientInfo),
  }),
);

export type DeriveSharedSecretRequest = typeof DeriveSharedSecretRequest.Type;

export const GenerateDataKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: KeyIdType,
    EncryptionContext: optionalKey(EncryptionContextType),
    NumberOfBytes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
    KeySpec: optionalKey(DataKeySpec),
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    Recipient: optionalKey(RecipientInfo),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type GenerateDataKeyRequest = typeof GenerateDataKeyRequest.Type;

export const GenerateDataKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EncryptionContext: optionalKey(EncryptionContextType),
    KeyId: KeyIdType,
    KeyPairSpec: DataKeyPairSpec,
    GrantTokens: optionalKey(
      Schema_Array(GrantTokenType).check(isMinLength(0), isMaxLength(10)),
    ),
    Recipient: optionalKey(RecipientInfo),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type GenerateDataKeyPairRequest = typeof GenerateDataKeyPairRequest.Type;

export const GenerateRandomRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NumberOfBytes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
    CustomKeyStoreId: optionalKey(CustomKeyStoreIdType),
    Recipient: optionalKey(RecipientInfo),
  }),
);

export type GenerateRandomRequest = typeof GenerateRandomRequest.Type;

export const GetKeyLastUsageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyIdType),
    KeyLastUsage: optionalKey(KeyLastUsageData),
    TrackingStartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    KeyCreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetKeyLastUsageResponse = typeof GetKeyLastUsageResponse.Type;

export const ListKeyRotationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Rotations: optionalKey(Schema_Array(RotationsListEntry)),
    NextMarker: optionalKey(MarkerType),
    Truncated: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type ListKeyRotationsResponse = typeof ListKeyRotationsResponse.Type;

export const DescribeCustomKeyStoresResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustomKeyStores: optionalKey(Schema_Array(CustomKeyStoresListEntry)),
      NextMarker: optionalKey(MarkerType),
      Truncated: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type DescribeCustomKeyStoresResponse =
  typeof DescribeCustomKeyStoresResponse.Type;

export const ListGrantsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Grants: optionalKey(Schema_Array(GrantListEntry)),
    NextMarker: optionalKey(MarkerType),
    Truncated: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type ListGrantsResponse = typeof ListGrantsResponse.Type;

export const KeyMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AWSAccountId: optionalKey(Schema_String),
    KeyId: KeyIdType,
    Arn: optionalKey(ArnType),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    Description: optionalKey(DescriptionType),
    KeyUsage: optionalKey(KeyUsageType),
    KeyState: optionalKey(KeyState),
    DeletionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ValidTo: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Origin: optionalKey(OriginType),
    CustomKeyStoreId: optionalKey(CustomKeyStoreIdType),
    CloudHsmClusterId: optionalKey(CloudHsmClusterIdType),
    ExpirationModel: optionalKey(ExpirationModelType),
    KeyManager: optionalKey(KeyManagerType),
    CustomerMasterKeySpec: optionalKey(CustomerMasterKeySpec),
    KeySpec: optionalKey(KeySpec),
    EncryptionAlgorithms: optionalKey(Schema_Array(EncryptionAlgorithmSpec)),
    SigningAlgorithms: optionalKey(Schema_Array(SigningAlgorithmSpec)),
    KeyAgreementAlgorithms: optionalKey(
      Schema_Array(KeyAgreementAlgorithmSpec),
    ),
    EncapsulationAlgorithms: optionalKey(
      Schema_Array(EncapsulationAlgorithmSpec),
    ),
    MultiRegion: optionalKey(Schema_Boolean),
    MultiRegionConfiguration: optionalKey(MultiRegionConfiguration),
    PendingDeletionWindowInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
    MacAlgorithms: optionalKey(Schema_Array(MacAlgorithmSpec)),
    XksKeyConfiguration: optionalKey(XksKeyConfigurationType),
    CurrentKeyMaterialId: optionalKey(BackingKeyIdType),
  }).annotate({ identifier: "KeyMetadata" }),
);

export type KeyMetadata = typeof KeyMetadata.Type;

export const CreateKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyMetadata: optionalKey(KeyMetadata),
  }),
);

export type CreateKeyResponse = typeof CreateKeyResponse.Type;

export const DescribeKeyResponse = CreateKeyResponse;

export type DescribeKeyResponse = typeof DescribeKeyResponse.Type;

export const ReplicateKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReplicaKeyMetadata: optionalKey(KeyMetadata),
    ReplicaPolicy: optionalKey(PolicyType),
    ReplicaTags: optionalKey(Schema_Array(Tag)),
  }),
);

export type ReplicateKeyResponse = typeof ReplicateKeyResponse.Type;
