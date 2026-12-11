// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^cluster-[2-7a-zA-Z]{11,16}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^https:\\/\\/[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(\\/[a-zA-Z0-9\\/_-]+\\/kms\\/xks\\/v\\d{1,2})$|^(\\/kms\\/xks\\/v\\d{1,2})$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(com|eu)\\.amazonaws\\.vpce\\.([a-z]+-){2,3}\\d+\\.vpce-svc-[0-9a-z]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@:/-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_.]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_\\s.-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([a-z]+-){2,3}\\d+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Z2-7]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\/+=]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:[a-z0-9-]+:[a-z0-9-]*:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

export const InvalidArnException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "KeyIdType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type KeyIdType = typeof KeyIdType.Type;

export const CustomKeyStoreIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "CustomKeyStoreIdType",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type CustomKeyStoreIdType = typeof CustomKeyStoreIdType.Type;

export const AliasNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "AliasNameType" }),
  ),
);

export type AliasNameType = typeof AliasNameType.Type;

export const CustomKeyStoreNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "CustomKeyStoreNameType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type CustomKeyStoreNameType = typeof CustomKeyStoreNameType.Type;

export const CloudHsmClusterIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(19).annotate({
      expected: "a string with at least 19 code points",
    }),
    Schema.isMaxCodePoints(24).annotate({
      expected: "a string with at most 24 code points",
    }),
    schemaPattern_2.annotate({ identifier: "CloudHsmClusterIdType" }),
  ),
);

export type CloudHsmClusterIdType = typeof CloudHsmClusterIdType.Type;

export const TrustAnchorCertificateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(5000).annotate({
      identifier: "TrustAnchorCertificateType",
      expected: "a string with at most 5000 code points",
    }),
  ),
);

export type TrustAnchorCertificateType = typeof TrustAnchorCertificateType.Type;

export const KeyStorePasswordType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(7).annotate({
      expected: "a string with at least 7 code points",
    }),
    Schema.isMaxCodePoints(32).annotate({
      identifier: "KeyStorePasswordType",
      expected: "a string with at most 32 code points",
    }),
  ),
);

export type KeyStorePasswordType = typeof KeyStorePasswordType.Type;

export const CustomKeyStoreType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AWS_CLOUDHSM"),
    Schema.Literal("EXTERNAL_KEY_STORE"),
  ]).annotate({ identifier: "CustomKeyStoreType" }),
);

export type CustomKeyStoreType = typeof CustomKeyStoreType.Type;

export const XksProxyUriEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_3.annotate({ identifier: "XksProxyUriEndpointType" }),
  ),
);

export type XksProxyUriEndpointType = typeof XksProxyUriEndpointType.Type;

export const XksProxyUriPathType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_4.annotate({ identifier: "XksProxyUriPathType" }),
  ),
);

export type XksProxyUriPathType = typeof XksProxyUriPathType.Type;

export const XksProxyVpcEndpointServiceNameType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern_5.annotate({
        identifier: "XksProxyVpcEndpointServiceNameType",
      }),
    ),
  );

export type XksProxyVpcEndpointServiceNameType =
  typeof XksProxyVpcEndpointServiceNameType.Type;

export const AccountIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_6.annotate({ identifier: "AccountIdType" }),
  ),
);

export type AccountIdType = typeof AccountIdType.Type;

export const XksProxyConnectivityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PUBLIC_ENDPOINT"),
    Schema.Literal("VPC_ENDPOINT_SERVICE"),
  ]).annotate({ identifier: "XksProxyConnectivityType" }),
);

export type XksProxyConnectivityType = typeof XksProxyConnectivityType.Type;

export const PrincipalIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_7.annotate({ identifier: "PrincipalIdType" }),
  ),
);

export type PrincipalIdType = typeof PrincipalIdType.Type;

export const GrantOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Decrypt"),
    Schema.Literal("Encrypt"),
    Schema.Literal("GenerateDataKey"),
    Schema.Literal("GenerateDataKeyWithoutPlaintext"),
    Schema.Literal("ReEncryptFrom"),
    Schema.Literal("ReEncryptTo"),
    Schema.Literal("Sign"),
    Schema.Literal("Verify"),
    Schema.Literal("GetPublicKey"),
    Schema.Literal("CreateGrant"),
    Schema.Literal("RetireGrant"),
    Schema.Literal("DescribeKey"),
    Schema.Literal("GenerateDataKeyPair"),
    Schema.Literal("GenerateDataKeyPairWithoutPlaintext"),
    Schema.Literal("GenerateMac"),
    Schema.Literal("VerifyMac"),
    Schema.Literal("DeriveSharedSecret"),
    Schema.Literal("Encapsulate"),
    Schema.Literal("Decapsulate"),
  ]).annotate({ identifier: "GrantOperation" }),
);

export type GrantOperation = typeof GrantOperation.Type;

export const GrantTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(8192).annotate({
      identifier: "GrantTokenType",
      expected: "a string with at most 8192 code points",
    }),
  ),
);

export type GrantTokenType = typeof GrantTokenType.Type;

export const GrantNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "GrantNameType" }),
  ),
);

export type GrantNameType = typeof GrantNameType.Type;

export const ServicePrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_8.annotate({ identifier: "ServicePrincipalType" }),
  ),
);

export type ServicePrincipalType = typeof ServicePrincipalType.Type;

export const GrantIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "GrantIdType",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type GrantIdType = typeof GrantIdType.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
    schemaPattern_9.annotate({ identifier: "PolicyType" }),
  ),
);

export type PolicyType = typeof PolicyType.Type;

export const DescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(8192).annotate({
      identifier: "DescriptionType",
      expected: "a string with at most 8192 code points",
    }),
  ),
);

export type DescriptionType = typeof DescriptionType.Type;

export const KeyUsageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SIGN_VERIFY"),
    Schema.Literal("ENCRYPT_DECRYPT"),
    Schema.Literal("GENERATE_VERIFY_MAC"),
    Schema.Literal("KEY_AGREEMENT"),
    Schema.Literal("ENCAPSULATE_DECAPSULATE"),
  ]).annotate({ identifier: "KeyUsageType" }),
);

export type KeyUsageType = typeof KeyUsageType.Type;

export const CustomerMasterKeySpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RSA_2048"),
    Schema.Literal("RSA_3072"),
    Schema.Literal("RSA_4096"),
    Schema.Literal("ECC_NIST_P256"),
    Schema.Literal("ECC_NIST_P384"),
    Schema.Literal("ECC_NIST_P521"),
    Schema.Literal("ECC_SECG_P256K1"),
    Schema.Literal("SYMMETRIC_DEFAULT"),
    Schema.Literal("HMAC_224"),
    Schema.Literal("HMAC_256"),
    Schema.Literal("HMAC_384"),
    Schema.Literal("HMAC_512"),
    Schema.Literal("SM2"),
  ]).annotate({ identifier: "CustomerMasterKeySpec" }),
);

export type CustomerMasterKeySpec = typeof CustomerMasterKeySpec.Type;

export const KeySpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RSA_2048"),
    Schema.Literal("RSA_3072"),
    Schema.Literal("RSA_4096"),
    Schema.Literal("ECC_NIST_P256"),
    Schema.Literal("ECC_NIST_P384"),
    Schema.Literal("ECC_NIST_P521"),
    Schema.Literal("ECC_SECG_P256K1"),
    Schema.Literal("SYMMETRIC_DEFAULT"),
    Schema.Literal("HMAC_224"),
    Schema.Literal("HMAC_256"),
    Schema.Literal("HMAC_384"),
    Schema.Literal("HMAC_512"),
    Schema.Literal("SM2"),
    Schema.Literal("ML_DSA_44"),
    Schema.Literal("ML_DSA_65"),
    Schema.Literal("ML_DSA_87"),
    Schema.Literal("ECC_NIST_EDWARDS25519"),
    Schema.Literal("ML_KEM_512"),
    Schema.Literal("ML_KEM_768"),
    Schema.Literal("ML_KEM_1024"),
  ]).annotate({ identifier: "KeySpec" }),
);

export type KeySpec = typeof KeySpec.Type;

export const OriginType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AWS_KMS"),
    Schema.Literal("EXTERNAL"),
    Schema.Literal("AWS_CLOUDHSM"),
    Schema.Literal("EXTERNAL_KEY_STORE"),
  ]).annotate({ identifier: "OriginType" }),
);

export type OriginType = typeof OriginType.Type;

export const XksKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_10.annotate({ identifier: "XksKeyIdType" }),
  ),
);

export type XksKeyIdType = typeof XksKeyIdType.Type;

export const CiphertextType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(6144).annotate({
      identifier: "CiphertextType",
      expected: "a string with at most 6144 code points",
    }),
  ),
);

export type CiphertextType = typeof CiphertextType.Type;

export const EncapsulationAlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ML_KEM").annotate({
    identifier: "EncapsulationAlgorithmSpec",
  }),
);

export type EncapsulationAlgorithmSpec = typeof EncapsulationAlgorithmSpec.Type;

export const PlaintextType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "PlaintextType",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type PlaintextType = typeof PlaintextType.Type;

export const EncryptionContextType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "EncryptionContextType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EncryptionContextType = typeof EncryptionContextType.Type;

export const EncryptionAlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SYMMETRIC_DEFAULT"),
    Schema.Literal("RSAES_OAEP_SHA_1"),
    Schema.Literal("RSAES_OAEP_SHA_256"),
    Schema.Literal("SM2PKE"),
  ]).annotate({ identifier: "EncryptionAlgorithmSpec" }),
);

export type EncryptionAlgorithmSpec = typeof EncryptionAlgorithmSpec.Type;

export const DryRunModifierType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("IGNORE_CIPHERTEXT").annotate({
    identifier: "DryRunModifierType",
  }),
);

export type DryRunModifierType = typeof DryRunModifierType.Type;

export const BackingKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(64).annotate({
      expected: "a string with at least 64 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_11.annotate({ identifier: "BackingKeyIdType" }),
  ),
);

export type BackingKeyIdType = typeof BackingKeyIdType.Type;

export const BackingKeyIdResponseType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_11.annotate({ identifier: "BackingKeyIdResponseType" }),
  ),
);

export type BackingKeyIdResponseType = typeof BackingKeyIdResponseType.Type;

export const KeyAgreementAlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ECDH").annotate({ identifier: "KeyAgreementAlgorithmSpec" }),
);

export type KeyAgreementAlgorithmSpec = typeof KeyAgreementAlgorithmSpec.Type;

export const PublicKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(8192).annotate({
      identifier: "PublicKeyType",
      expected: "a string with at most 8192 code points",
    }),
  ),
);

export type PublicKeyType = typeof PublicKeyType.Type;

export const MarkerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_12.annotate({ identifier: "MarkerType" }),
  ),
);

export type MarkerType = typeof MarkerType.Type;

export const DataKeySpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("AES_256"), Schema.Literal("AES_128")]).annotate(
    { identifier: "DataKeySpec" },
  ),
);

export type DataKeySpec = typeof DataKeySpec.Type;

export const DataKeyPairSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RSA_2048"),
    Schema.Literal("RSA_3072"),
    Schema.Literal("RSA_4096"),
    Schema.Literal("ECC_NIST_P256"),
    Schema.Literal("ECC_NIST_P384"),
    Schema.Literal("ECC_NIST_P521"),
    Schema.Literal("ECC_SECG_P256K1"),
    Schema.Literal("SM2"),
    Schema.Literal("ECC_NIST_EDWARDS25519"),
    Schema.Literal("ML_KEM_512"),
    Schema.Literal("ML_KEM_768"),
    Schema.Literal("ML_KEM_1024"),
  ]).annotate({ identifier: "DataKeyPairSpec" }),
);

export type DataKeyPairSpec = typeof DataKeyPairSpec.Type;

export const MacAlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("HMAC_SHA_224"),
    Schema.Literal("HMAC_SHA_256"),
    Schema.Literal("HMAC_SHA_384"),
    Schema.Literal("HMAC_SHA_512"),
  ]).annotate({ identifier: "MacAlgorithmSpec" }),
);

export type MacAlgorithmSpec = typeof MacAlgorithmSpec.Type;

export const PolicyNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_13.annotate({ identifier: "PolicyNameType" }),
  ),
);

export type PolicyNameType = typeof PolicyNameType.Type;

export const AlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RSAES_PKCS1_V1_5"),
    Schema.Literal("RSAES_OAEP_SHA_1"),
    Schema.Literal("RSAES_OAEP_SHA_256"),
    Schema.Literal("RSA_AES_KEY_WRAP_SHA_1"),
    Schema.Literal("RSA_AES_KEY_WRAP_SHA_256"),
    Schema.Literal("SM2PKE"),
  ]).annotate({ identifier: "AlgorithmSpec" }),
);

export type AlgorithmSpec = typeof AlgorithmSpec.Type;

export const WrappingKeySpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RSA_2048"),
    Schema.Literal("RSA_3072"),
    Schema.Literal("RSA_4096"),
    Schema.Literal("SM2"),
  ]).annotate({ identifier: "WrappingKeySpec" }),
);

export type WrappingKeySpec = typeof WrappingKeySpec.Type;

export const SigningAlgorithmSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RSASSA_PSS_SHA_256"),
    Schema.Literal("RSASSA_PSS_SHA_384"),
    Schema.Literal("RSASSA_PSS_SHA_512"),
    Schema.Literal("RSASSA_PKCS1_V1_5_SHA_256"),
    Schema.Literal("RSASSA_PKCS1_V1_5_SHA_384"),
    Schema.Literal("RSASSA_PKCS1_V1_5_SHA_512"),
    Schema.Literal("ECDSA_SHA_256"),
    Schema.Literal("ECDSA_SHA_384"),
    Schema.Literal("ECDSA_SHA_512"),
    Schema.Literal("SM2DSA"),
    Schema.Literal("ML_DSA_SHAKE_256"),
    Schema.Literal("ED25519_SHA_512"),
    Schema.Literal("ED25519_PH_SHA_512"),
  ]).annotate({ identifier: "SigningAlgorithmSpec" }),
);

export type SigningAlgorithmSpec = typeof SigningAlgorithmSpec.Type;

export const ExpirationModelType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("KEY_MATERIAL_EXPIRES"),
    Schema.Literal("KEY_MATERIAL_DOES_NOT_EXPIRE"),
  ]).annotate({ identifier: "ExpirationModelType" }),
);

export type ExpirationModelType = typeof ExpirationModelType.Type;

export const ImportType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NEW_KEY_MATERIAL"),
    Schema.Literal("EXISTING_KEY_MATERIAL"),
  ]).annotate({ identifier: "ImportType" }),
);

export type ImportType = typeof ImportType.Type;

export const KeyMaterialDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_14.annotate({ identifier: "KeyMaterialDescriptionType" }),
  ),
);

export type KeyMaterialDescriptionType = typeof KeyMaterialDescriptionType.Type;

export const IncludeKeyMaterial = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALL_KEY_MATERIAL"),
    Schema.Literal("ROTATIONS_ONLY"),
  ]).annotate({ identifier: "IncludeKeyMaterial" }),
);

export type IncludeKeyMaterial = typeof IncludeKeyMaterial.Type;

export const RegionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_15.annotate({ identifier: "RegionType" }),
  ),
);

export type RegionType = typeof RegionType.Type;

export const KeyState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Creating"),
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
    Schema.Literal("PendingDeletion"),
    Schema.Literal("PendingImport"),
    Schema.Literal("PendingReplicaDeletion"),
    Schema.Literal("Unavailable"),
    Schema.Literal("Updating"),
  ]).annotate({ identifier: "KeyState" }),
);

export type KeyState = typeof KeyState.Type;

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RAW"),
    Schema.Literal("DIGEST"),
    Schema.Literal("EXTERNAL_MU"),
  ]).annotate({ identifier: "MessageType" }),
);

export type MessageType = typeof MessageType.Type;

export const TagKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKeyType",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKeyType = typeof TagKeyType.Type;

export const XksProxyAuthenticationAccessKeyIdType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
      schemaPattern_16.annotate({
        identifier: "XksProxyAuthenticationAccessKeyIdType",
      }),
    ),
  );

export type XksProxyAuthenticationAccessKeyIdType =
  typeof XksProxyAuthenticationAccessKeyIdType.Type;

export const XksProxyAuthenticationRawSecretAccessKeyType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinCodePoints(43).annotate({
        expected: "a string with at least 43 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern_17.annotate({
        identifier: "XksProxyAuthenticationRawSecretAccessKeyType",
      }),
    ),
  );

export type XksProxyAuthenticationRawSecretAccessKeyType =
  typeof XksProxyAuthenticationRawSecretAccessKeyType.Type;

export const GrantConstraintSourceArnType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
      schemaPattern_18.annotate({ identifier: "GrantConstraintSourceArnType" }),
    ),
);

export type GrantConstraintSourceArnType =
  typeof GrantConstraintSourceArnType.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValueType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValueType = typeof TagValueType.Type;

export const ArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "ArnType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type ArnType = typeof ArnType.Type;

export const KeyManagerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("AWS"), Schema.Literal("CUSTOMER")]).annotate({
    identifier: "KeyManagerType",
  }),
);

export type KeyManagerType = typeof KeyManagerType.Type;

export const KeyEncryptionMechanism = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("RSAES_OAEP_SHA_256").annotate({
    identifier: "KeyEncryptionMechanism",
  }),
);

export type KeyEncryptionMechanism = typeof KeyEncryptionMechanism.Type;

export const AttestationDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(262144).annotate({
      identifier: "AttestationDocumentType",
      expected: "a string with at most 262144 code points",
    }),
  ),
);

export type AttestationDocumentType = typeof AttestationDocumentType.Type;

export const ConnectionStateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CONNECTED"),
    Schema.Literal("CONNECTING"),
    Schema.Literal("FAILED"),
    Schema.Literal("DISCONNECTED"),
    Schema.Literal("DISCONNECTING"),
  ]).annotate({ identifier: "ConnectionStateType" }),
);

export type ConnectionStateType = typeof ConnectionStateType.Type;

export const ConnectionErrorCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INVALID_CREDENTIALS"),
    Schema.Literal("CLUSTER_NOT_FOUND"),
    Schema.Literal("NETWORK_ERRORS"),
    Schema.Literal("INTERNAL_ERROR"),
    Schema.Literal("INSUFFICIENT_CLOUDHSM_HSMS"),
    Schema.Literal("USER_LOCKED_OUT"),
    Schema.Literal("USER_NOT_FOUND"),
    Schema.Literal("USER_LOGGED_IN"),
    Schema.Literal("SUBNET_NOT_FOUND"),
    Schema.Literal("INSUFFICIENT_FREE_ADDRESSES_IN_SUBNET"),
    Schema.Literal("XKS_PROXY_ACCESS_DENIED"),
    Schema.Literal("XKS_PROXY_NOT_REACHABLE"),
    Schema.Literal("XKS_VPC_ENDPOINT_SERVICE_NOT_FOUND"),
    Schema.Literal("XKS_PROXY_INVALID_RESPONSE"),
    Schema.Literal("XKS_PROXY_INVALID_CONFIGURATION"),
    Schema.Literal("XKS_VPC_ENDPOINT_SERVICE_INVALID_CONFIGURATION"),
    Schema.Literal("XKS_PROXY_TIMED_OUT"),
    Schema.Literal("XKS_PROXY_INVALID_TLS_CONFIGURATION"),
  ]).annotate({ identifier: "ConnectionErrorCodeType" }),
);

export type ConnectionErrorCodeType = typeof ConnectionErrorCodeType.Type;

export const KeyLastUsageTrackingOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Decrypt"),
      Schema.Literal("DeriveSharedSecret"),
      Schema.Literal("Encrypt"),
      Schema.Literal("GenerateDataKey"),
      Schema.Literal("GenerateDataKeyPair"),
      Schema.Literal("GenerateDataKeyPairWithoutPlaintext"),
      Schema.Literal("GenerateDataKeyWithoutPlaintext"),
      Schema.Literal("GenerateMac"),
      Schema.Literal("ReEncrypt"),
      Schema.Literal("Sign"),
      Schema.Literal("Verify"),
      Schema.Literal("VerifyMac"),
      Schema.Literal("Encapsulate"),
      Schema.Literal("Decapsulate"),
    ]).annotate({ identifier: "KeyLastUsageTrackingOperation" }),
);

export type KeyLastUsageTrackingOperation =
  typeof KeyLastUsageTrackingOperation.Type;

export const ImportState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IMPORTED"),
    Schema.Literal("PENDING_IMPORT"),
  ]).annotate({ identifier: "ImportState" }),
);

export type ImportState = typeof ImportState.Type;

export const KeyMaterialState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NON_CURRENT"),
    Schema.Literal("CURRENT"),
    Schema.Literal("PENDING_ROTATION"),
    Schema.Literal("PENDING_MULTI_REGION_IMPORT_AND_ROTATION"),
  ]).annotate({ identifier: "KeyMaterialState" }),
);

export type KeyMaterialState = typeof KeyMaterialState.Type;

export const RotationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AUTOMATIC"),
    Schema.Literal("ON_DEMAND"),
  ]).annotate({ identifier: "RotationType" }),
);

export type RotationType = typeof RotationType.Type;

export const MultiRegionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("PRIMARY"), Schema.Literal("REPLICA")]).annotate(
    { identifier: "MultiRegionKeyType" },
  ),
);

export type MultiRegionKeyType = typeof MultiRegionKeyType.Type;

export const CancelKeyDeletionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
  }),
);

export type CancelKeyDeletionRequest = typeof CancelKeyDeletionRequest.Type;

export const CancelKeyDeletionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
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
  Schema.Struct({
    KeyId: KeyIdType,
    RotationPeriodInDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(90).annotate({
          expected: "a value greater than or equal to 90",
        }),
        Schema.isLessThanOrEqualTo(2560).annotate({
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
    Schema.Struct({
      KeyRotationEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      KeyId: Schema.optionalKey(KeyIdType),
      RotationPeriodInDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(90).annotate({
            expected: "a value greater than or equal to 90",
          }),
          Schema.isLessThanOrEqualTo(2560).annotate({
            expected: "a value less than or equal to 2560",
          }),
        ),
      ),
      NextRotationDate: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OnDemandRotationStartDate: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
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
  Schema.Struct({
    KeyId: KeyIdType,
    PendingWindowInDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
  }),
);

export type ScheduleKeyDeletionRequest = typeof ScheduleKeyDeletionRequest.Type;

export const ConnectCustomKeyStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CustomKeyStoreId: CustomKeyStoreIdType,
    }),
);

export type ConnectCustomKeyStoreRequest =
  typeof ConnectCustomKeyStoreRequest.Type;

export const CreateCustomKeyStoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CustomKeyStoreId: Schema.optionalKey(CustomKeyStoreIdType),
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
  Schema.Struct({
    AliasName: AliasNameType,
    TargetKeyId: KeyIdType,
  }),
);

export type CreateAliasRequest = typeof CreateAliasRequest.Type;

export const DeleteAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AliasName: AliasNameType,
  }),
);

export type DeleteAliasRequest = typeof DeleteAliasRequest.Type;

export const UpdateAliasRequest = CreateAliasRequest;

export type UpdateAliasRequest = typeof UpdateAliasRequest.Type;

export const DescribeKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }),
);

export type DescribeKeyRequest = typeof DescribeKeyRequest.Type;

export const GetPublicKeyRequest = DescribeKeyRequest;

export type GetPublicKeyRequest = typeof GetPublicKeyRequest.Type;

export const CreateGrantResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GrantToken: Schema.optionalKey(GrantTokenType),
    GrantId: Schema.optionalKey(GrantIdType),
  }),
);

export type CreateGrantResponse = typeof CreateGrantResponse.Type;

export const RetireGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GrantToken: Schema.optionalKey(GrantTokenType),
    KeyId: Schema.optionalKey(KeyIdType),
    GrantId: Schema.optionalKey(GrantIdType),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type RetireGrantRequest = typeof RetireGrantRequest.Type;

export const RevokeGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    GrantId: GrantIdType,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type RevokeGrantRequest = typeof RevokeGrantRequest.Type;

export const UpdateKeyDescriptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      KeyId: KeyIdType,
      Description: DescriptionType,
    }),
);

export type UpdateKeyDescriptionRequest =
  typeof UpdateKeyDescriptionRequest.Type;

export const XksKeyConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(XksKeyIdType),
  }).annotate({ identifier: "XksKeyConfigurationType" }),
);

export type XksKeyConfigurationType = typeof XksKeyConfigurationType.Type;

export const DecapsulateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    SharedSecretCiphertextBlob: CiphertextType,
    EncapsulationAlgorithm: EncapsulationAlgorithmSpec,
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DecapsulateRequest = typeof DecapsulateRequest.Type;

export const EncapsulateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    EncapsulationAlgorithm: EncapsulationAlgorithmSpec,
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type EncapsulateRequest = typeof EncapsulateRequest.Type;

export const DecapsulateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    SharedSecret: Schema.optionalKey(PlaintextType),
    EncapsulationAlgorithm: Schema.optionalKey(EncapsulationAlgorithmSpec),
  }),
);

export type DecapsulateResponse = typeof DecapsulateResponse.Type;

export const EncapsulateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    SharedSecret: Schema.optionalKey(PlaintextType),
    SharedSecretCiphertextBlob: Schema.optionalKey(CiphertextType),
    EncapsulationAlgorithm: Schema.optionalKey(EncapsulationAlgorithmSpec),
  }),
);

export type EncapsulateResponse = typeof EncapsulateResponse.Type;

export const GenerateRandomResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Plaintext: Schema.optionalKey(PlaintextType),
    CiphertextForRecipient: Schema.optionalKey(CiphertextType),
  }),
);

export type GenerateRandomResponse = typeof GenerateRandomResponse.Type;

export const GetParametersForImportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      KeyId: Schema.optionalKey(KeyIdType),
      ImportToken: Schema.optionalKey(CiphertextType),
      PublicKey: Schema.optionalKey(PlaintextType),
      ParametersValidTo: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type GetParametersForImportResponse =
  typeof GetParametersForImportResponse.Type;

export const EncryptRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    Plaintext: PlaintextType,
    EncryptionContext: Schema.optionalKey(EncryptionContextType),
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    EncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type EncryptRequest = typeof EncryptRequest.Type;

export const EncryptResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CiphertextBlob: Schema.optionalKey(CiphertextType),
    KeyId: Schema.optionalKey(KeyIdType),
    EncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
  }),
);

export type EncryptResponse = typeof EncryptResponse.Type;

export const ReEncryptRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CiphertextBlob: Schema.optionalKey(CiphertextType),
    SourceEncryptionContext: Schema.optionalKey(EncryptionContextType),
    SourceKeyId: Schema.optionalKey(KeyIdType),
    DestinationKeyId: KeyIdType,
    DestinationEncryptionContext: Schema.optionalKey(EncryptionContextType),
    SourceEncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
    DestinationEncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
    DryRunModifiers: Schema.optionalKey(Schema.Array(DryRunModifierType)),
  }),
);

export type ReEncryptRequest = typeof ReEncryptRequest.Type;

export const DecryptResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    Plaintext: Schema.optionalKey(PlaintextType),
    EncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
    CiphertextForRecipient: Schema.optionalKey(CiphertextType),
    KeyMaterialId: Schema.optionalKey(BackingKeyIdType),
  }),
);

export type DecryptResponse = typeof DecryptResponse.Type;

export const DeleteImportedKeyMaterialRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      KeyId: KeyIdType,
      KeyMaterialId: Schema.optionalKey(BackingKeyIdType),
    }),
  );

export type DeleteImportedKeyMaterialRequest =
  typeof DeleteImportedKeyMaterialRequest.Type;

export const GenerateDataKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CiphertextBlob: Schema.optionalKey(CiphertextType),
    Plaintext: Schema.optionalKey(PlaintextType),
    KeyId: Schema.optionalKey(KeyIdType),
    CiphertextForRecipient: Schema.optionalKey(CiphertextType),
    KeyMaterialId: Schema.optionalKey(BackingKeyIdType),
  }),
);

export type GenerateDataKeyResponse = typeof GenerateDataKeyResponse.Type;

export const GenerateDataKeyWithoutPlaintextResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CiphertextBlob: Schema.optionalKey(CiphertextType),
      KeyId: Schema.optionalKey(KeyIdType),
      KeyMaterialId: Schema.optionalKey(BackingKeyIdType),
    }),
  );

export type GenerateDataKeyWithoutPlaintextResponse =
  typeof GenerateDataKeyWithoutPlaintextResponse.Type;

export const ImportKeyMaterialResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    KeyMaterialId: Schema.optionalKey(BackingKeyIdType),
  }),
);

export type ImportKeyMaterialResponse = typeof ImportKeyMaterialResponse.Type;

export const ReEncryptResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CiphertextBlob: Schema.optionalKey(CiphertextType),
    SourceKeyId: Schema.optionalKey(KeyIdType),
    KeyId: Schema.optionalKey(KeyIdType),
    SourceEncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
    DestinationEncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
    SourceKeyMaterialId: Schema.optionalKey(BackingKeyIdType),
    DestinationKeyMaterialId: Schema.optionalKey(BackingKeyIdType),
  }),
);

export type ReEncryptResponse = typeof ReEncryptResponse.Type;

export const DeleteImportedKeyMaterialResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      KeyId: Schema.optionalKey(KeyIdType),
      KeyMaterialId: Schema.optionalKey(BackingKeyIdResponseType),
    }),
  );

export type DeleteImportedKeyMaterialResponse =
  typeof DeleteImportedKeyMaterialResponse.Type;

export const DeriveSharedSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    SharedSecret: Schema.optionalKey(PlaintextType),
    CiphertextForRecipient: Schema.optionalKey(CiphertextType),
    KeyAgreementAlgorithm: Schema.optionalKey(KeyAgreementAlgorithmSpec),
    KeyOrigin: Schema.optionalKey(OriginType),
  }),
);

export type DeriveSharedSecretResponse = typeof DeriveSharedSecretResponse.Type;

export const DescribeCustomKeyStoresRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CustomKeyStoreId: Schema.optionalKey(CustomKeyStoreIdType),
      CustomKeyStoreName: Schema.optionalKey(CustomKeyStoreNameType),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: Schema.optionalKey(MarkerType),
    }),
);

export type DescribeCustomKeyStoresRequest =
  typeof DescribeCustomKeyStoresRequest.Type;

export const ListAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: Schema.optionalKey(MarkerType),
  }),
);

export type ListAliasesRequest = typeof ListAliasesRequest.Type;

export const ListGrantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: Schema.optionalKey(MarkerType),
    KeyId: KeyIdType,
    GrantId: Schema.optionalKey(GrantIdType),
    GranteePrincipal: Schema.optionalKey(PrincipalIdType),
    GranteeServicePrincipal: Schema.optionalKey(ServicePrincipalType),
  }),
);

export type ListGrantsRequest = typeof ListGrantsRequest.Type;

export const ListKeyPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: Schema.optionalKey(MarkerType),
  }),
);

export type ListKeyPoliciesRequest = typeof ListKeyPoliciesRequest.Type;

export const ListKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: Schema.optionalKey(MarkerType),
  }),
);

export type ListKeysRequest = typeof ListKeysRequest.Type;

export const ListResourceTagsRequest = ListKeyPoliciesRequest;

export type ListResourceTagsRequest = typeof ListResourceTagsRequest.Type;

export const ListRetirableGrantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: Schema.optionalKey(MarkerType),
    RetiringPrincipal: Schema.optionalKey(PrincipalIdType),
    RetiringServicePrincipal: Schema.optionalKey(ServicePrincipalType),
  }),
);

export type ListRetirableGrantsRequest = typeof ListRetirableGrantsRequest.Type;

export const GenerateDataKeyWithoutPlaintextRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      KeyId: KeyIdType,
      EncryptionContext: Schema.optionalKey(EncryptionContextType),
      KeySpec: Schema.optionalKey(DataKeySpec),
      NumberOfBytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
      GrantTokens: Schema.optionalKey(
        Schema.Array(GrantTokenType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GenerateDataKeyWithoutPlaintextRequest =
  typeof GenerateDataKeyWithoutPlaintextRequest.Type;

export const GenerateDataKeyPairResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PrivateKeyCiphertextBlob: Schema.optionalKey(CiphertextType),
      PrivateKeyPlaintext: Schema.optionalKey(PlaintextType),
      PublicKey: Schema.optionalKey(PublicKeyType),
      KeyId: Schema.optionalKey(KeyIdType),
      KeyPairSpec: Schema.optionalKey(DataKeyPairSpec),
      CiphertextForRecipient: Schema.optionalKey(CiphertextType),
      KeyMaterialId: Schema.optionalKey(BackingKeyIdType),
    }),
);

export type GenerateDataKeyPairResponse =
  typeof GenerateDataKeyPairResponse.Type;

export const GenerateDataKeyPairWithoutPlaintextRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EncryptionContext: Schema.optionalKey(EncryptionContextType),
      KeyId: KeyIdType,
      KeyPairSpec: DataKeyPairSpec,
      GrantTokens: Schema.optionalKey(
        Schema.Array(GrantTokenType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GenerateDataKeyPairWithoutPlaintextRequest =
  typeof GenerateDataKeyPairWithoutPlaintextRequest.Type;

export const GenerateDataKeyPairWithoutPlaintextResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PrivateKeyCiphertextBlob: Schema.optionalKey(CiphertextType),
      PublicKey: Schema.optionalKey(PublicKeyType),
      KeyId: Schema.optionalKey(KeyIdType),
      KeyPairSpec: Schema.optionalKey(DataKeyPairSpec),
      KeyMaterialId: Schema.optionalKey(BackingKeyIdType),
    }),
  );

export type GenerateDataKeyPairWithoutPlaintextResponse =
  typeof GenerateDataKeyPairWithoutPlaintextResponse.Type;

export const GenerateMacRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: PlaintextType,
    KeyId: KeyIdType,
    MacAlgorithm: MacAlgorithmSpec,
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GenerateMacRequest = typeof GenerateMacRequest.Type;

export const GenerateMacResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Mac: Schema.optionalKey(CiphertextType),
    MacAlgorithm: Schema.optionalKey(MacAlgorithmSpec),
    KeyId: Schema.optionalKey(KeyIdType),
  }),
);

export type GenerateMacResponse = typeof GenerateMacResponse.Type;

export const VerifyMacRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: PlaintextType,
    KeyId: KeyIdType,
    MacAlgorithm: MacAlgorithmSpec,
    Mac: CiphertextType,
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type VerifyMacRequest = typeof VerifyMacRequest.Type;

export const VerifyMacResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    MacValid: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    MacAlgorithm: Schema.optionalKey(MacAlgorithmSpec),
  }),
);

export type VerifyMacResponse = typeof VerifyMacResponse.Type;

export const GetKeyPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    PolicyName: Schema.optionalKey(PolicyNameType),
  }),
);

export type GetKeyPolicyRequest = typeof GetKeyPolicyRequest.Type;

export const GetKeyPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Policy: Schema.optionalKey(PolicyType),
    PolicyName: Schema.optionalKey(PolicyNameType),
  }),
);

export type GetKeyPolicyResponse = typeof GetKeyPolicyResponse.Type;

export const ListKeyPoliciesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyNames: Schema.optionalKey(Schema.Array(PolicyNameType)),
    NextMarker: Schema.optionalKey(MarkerType),
    Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type ListKeyPoliciesResponse = typeof ListKeyPoliciesResponse.Type;

export const PutKeyPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    PolicyName: Schema.optionalKey(PolicyNameType),
    Policy: PolicyType,
    BypassPolicyLockoutSafetyCheck: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type PutKeyPolicyRequest = typeof PutKeyPolicyRequest.Type;

export const GetParametersForImportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      KeyId: KeyIdType,
      WrappingAlgorithm: AlgorithmSpec,
      WrappingKeySpec: WrappingKeySpec,
    }),
);

export type GetParametersForImportRequest =
  typeof GetParametersForImportRequest.Type;

export const GetPublicKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    PublicKey: Schema.optionalKey(PublicKeyType),
    CustomerMasterKeySpec: Schema.optionalKey(CustomerMasterKeySpec),
    KeySpec: Schema.optionalKey(KeySpec),
    KeyUsage: Schema.optionalKey(KeyUsageType),
    EncryptionAlgorithms: Schema.optionalKey(
      Schema.Array(EncryptionAlgorithmSpec),
    ),
    SigningAlgorithms: Schema.optionalKey(Schema.Array(SigningAlgorithmSpec)),
    KeyAgreementAlgorithms: Schema.optionalKey(
      Schema.Array(KeyAgreementAlgorithmSpec),
    ),
    EncapsulationAlgorithms: Schema.optionalKey(
      Schema.Array(EncapsulationAlgorithmSpec),
    ),
  }),
);

export type GetPublicKeyResponse = typeof GetPublicKeyResponse.Type;

export const SignResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    Signature: Schema.optionalKey(CiphertextType),
    SigningAlgorithm: Schema.optionalKey(SigningAlgorithmSpec),
  }),
);

export type SignResponse = typeof SignResponse.Type;

export const VerifyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    SignatureValid: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    SigningAlgorithm: Schema.optionalKey(SigningAlgorithmSpec),
  }),
);

export type VerifyResponse = typeof VerifyResponse.Type;

export const ImportKeyMaterialRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    ImportToken: CiphertextType,
    EncryptedKeyMaterial: CiphertextType,
    ValidTo: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExpirationModel: Schema.optionalKey(ExpirationModelType),
    ImportType: Schema.optionalKey(ImportType),
    KeyMaterialDescription: Schema.optionalKey(KeyMaterialDescriptionType),
    KeyMaterialId: Schema.optionalKey(BackingKeyIdType),
  }),
);

export type ImportKeyMaterialRequest = typeof ImportKeyMaterialRequest.Type;

export const ListKeyRotationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    IncludeKeyMaterial: Schema.optionalKey(IncludeKeyMaterial),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: Schema.optionalKey(MarkerType),
  }),
);

export type ListKeyRotationsRequest = typeof ListKeyRotationsRequest.Type;

export const UpdatePrimaryRegionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    PrimaryRegion: RegionType,
  }),
);

export type UpdatePrimaryRegionRequest = typeof UpdatePrimaryRegionRequest.Type;

export const ScheduleKeyDeletionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      KeyId: Schema.optionalKey(KeyIdType),
      DeletionDate: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      KeyState: Schema.optionalKey(KeyState),
      PendingWindowInDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(365).annotate({
            expected: "a value less than or equal to 365",
          }),
        ),
      ),
    }),
);

export type ScheduleKeyDeletionResponse =
  typeof ScheduleKeyDeletionResponse.Type;

export const SignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    Message: PlaintextType,
    MessageType: Schema.optionalKey(MessageType),
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    SigningAlgorithm: SigningAlgorithmSpec,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type SignRequest = typeof SignRequest.Type;

export const VerifyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    Message: PlaintextType,
    MessageType: Schema.optionalKey(MessageType),
    Signature: CiphertextType,
    SigningAlgorithm: SigningAlgorithmSpec,
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type VerifyRequest = typeof VerifyRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    TagKeys: Schema.Array(TagKeyType),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const XksProxyConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Connectivity: Schema.optionalKey(XksProxyConnectivityType),
    AccessKeyId: Schema.optionalKey(XksProxyAuthenticationAccessKeyIdType),
    UriEndpoint: Schema.optionalKey(XksProxyUriEndpointType),
    UriPath: Schema.optionalKey(XksProxyUriPathType),
    VpcEndpointServiceName: Schema.optionalKey(
      XksProxyVpcEndpointServiceNameType,
    ),
    VpcEndpointServiceOwner: Schema.optionalKey(AccountIdType),
  }).annotate({ identifier: "XksProxyConfigurationType" }),
);

export type XksProxyConfigurationType = typeof XksProxyConfigurationType.Type;

export const XksProxyAuthenticationCredentialType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccessKeyId: XksProxyAuthenticationAccessKeyIdType,
      RawSecretAccessKey: XksProxyAuthenticationRawSecretAccessKeyType,
    }).annotate({ identifier: "XksProxyAuthenticationCredentialType" }),
  );

export type XksProxyAuthenticationCredentialType =
  typeof XksProxyAuthenticationCredentialType.Type;

export const GrantConstraints = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EncryptionContextSubset: Schema.optionalKey(EncryptionContextType),
    EncryptionContextEquals: Schema.optionalKey(EncryptionContextType),
    SourceArn: Schema.optionalKey(GrantConstraintSourceArnType),
  }).annotate({ identifier: "GrantConstraints" }),
);

export type GrantConstraints = typeof GrantConstraints.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagKey: TagKeyType,
    TagValue: TagValueType,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AliasListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AliasName: Schema.optionalKey(AliasNameType),
    AliasArn: Schema.optionalKey(ArnType),
    TargetKeyId: Schema.optionalKey(KeyIdType),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastUpdatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "AliasListEntry" }),
);

export type AliasListEntry = typeof AliasListEntry.Type;

export const KeyListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    KeyArn: Schema.optionalKey(ArnType),
  }).annotate({ identifier: "KeyListEntry" }),
);

export type KeyListEntry = typeof KeyListEntry.Type;

export const MultiRegionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(ArnType),
    Region: Schema.optionalKey(RegionType),
  }).annotate({ identifier: "MultiRegionKey" }),
);

export type MultiRegionKey = typeof MultiRegionKey.Type;

export const RecipientInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyEncryptionAlgorithm: Schema.optionalKey(KeyEncryptionMechanism),
    AttestationDocument: Schema.optionalKey(AttestationDocumentType),
  }).annotate({ identifier: "RecipientInfo" }),
);

export type RecipientInfo = typeof RecipientInfo.Type;

export const KeyLastUsageData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Operation: Schema.optionalKey(KeyLastUsageTrackingOperation),
    Timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CloudTrailEventId: Schema.optionalKey(Schema.String),
    KmsRequestId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "KeyLastUsageData" }),
);

export type KeyLastUsageData = typeof KeyLastUsageData.Type;

export const RotationsListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    KeyMaterialId: Schema.optionalKey(BackingKeyIdType),
    KeyMaterialDescription: Schema.optionalKey(KeyMaterialDescriptionType),
    ImportState: Schema.optionalKey(ImportState),
    KeyMaterialState: Schema.optionalKey(KeyMaterialState),
    ExpirationModel: Schema.optionalKey(ExpirationModelType),
    ValidTo: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    RotationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    RotationType: Schema.optionalKey(RotationType),
  }).annotate({ identifier: "RotationsListEntry" }),
);

export type RotationsListEntry = typeof RotationsListEntry.Type;

export const CustomKeyStoresListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CustomKeyStoreId: Schema.optionalKey(CustomKeyStoreIdType),
    CustomKeyStoreName: Schema.optionalKey(CustomKeyStoreNameType),
    CloudHsmClusterId: Schema.optionalKey(CloudHsmClusterIdType),
    TrustAnchorCertificate: Schema.optionalKey(TrustAnchorCertificateType),
    ConnectionState: Schema.optionalKey(ConnectionStateType),
    ConnectionErrorCode: Schema.optionalKey(ConnectionErrorCodeType),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CustomKeyStoreType: Schema.optionalKey(CustomKeyStoreType),
    XksProxyConfiguration: Schema.optionalKey(XksProxyConfigurationType),
  }).annotate({ identifier: "CustomKeyStoresListEntry" }),
);

export type CustomKeyStoresListEntry = typeof CustomKeyStoresListEntry.Type;

export const CreateCustomKeyStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CustomKeyStoreName: CustomKeyStoreNameType,
      CloudHsmClusterId: Schema.optionalKey(CloudHsmClusterIdType),
      TrustAnchorCertificate: Schema.optionalKey(TrustAnchorCertificateType),
      KeyStorePassword: Schema.optionalKey(KeyStorePasswordType),
      CustomKeyStoreType: Schema.optionalKey(CustomKeyStoreType),
      XksProxyUriEndpoint: Schema.optionalKey(XksProxyUriEndpointType),
      XksProxyUriPath: Schema.optionalKey(XksProxyUriPathType),
      XksProxyVpcEndpointServiceName: Schema.optionalKey(
        XksProxyVpcEndpointServiceNameType,
      ),
      XksProxyVpcEndpointServiceOwner: Schema.optionalKey(AccountIdType),
      XksProxyAuthenticationCredential: Schema.optionalKey(
        XksProxyAuthenticationCredentialType,
      ),
      XksProxyConnectivity: Schema.optionalKey(XksProxyConnectivityType),
    }),
);

export type CreateCustomKeyStoreRequest =
  typeof CreateCustomKeyStoreRequest.Type;

export const UpdateCustomKeyStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CustomKeyStoreId: CustomKeyStoreIdType,
      NewCustomKeyStoreName: Schema.optionalKey(CustomKeyStoreNameType),
      KeyStorePassword: Schema.optionalKey(KeyStorePasswordType),
      CloudHsmClusterId: Schema.optionalKey(CloudHsmClusterIdType),
      XksProxyUriEndpoint: Schema.optionalKey(XksProxyUriEndpointType),
      XksProxyUriPath: Schema.optionalKey(XksProxyUriPathType),
      XksProxyVpcEndpointServiceName: Schema.optionalKey(
        XksProxyVpcEndpointServiceNameType,
      ),
      XksProxyVpcEndpointServiceOwner: Schema.optionalKey(AccountIdType),
      XksProxyAuthenticationCredential: Schema.optionalKey(
        XksProxyAuthenticationCredentialType,
      ),
      XksProxyConnectivity: Schema.optionalKey(XksProxyConnectivityType),
    }),
);

export type UpdateCustomKeyStoreRequest =
  typeof UpdateCustomKeyStoreRequest.Type;

export const CreateGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    GranteePrincipal: Schema.optionalKey(PrincipalIdType),
    RetiringPrincipal: Schema.optionalKey(PrincipalIdType),
    Operations: Schema.Array(GrantOperation),
    Constraints: Schema.optionalKey(GrantConstraints),
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    Name: Schema.optionalKey(GrantNameType),
    DryRun: Schema.optionalKey(Schema.Boolean),
    GranteeServicePrincipal: Schema.optionalKey(ServicePrincipalType),
    RetiringServicePrincipal: Schema.optionalKey(ServicePrincipalType),
  }),
);

export type CreateGrantRequest = typeof CreateGrantRequest.Type;

export const GrantListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    GrantId: Schema.optionalKey(GrantIdType),
    Name: Schema.optionalKey(GrantNameType),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    GranteePrincipal: Schema.optionalKey(PrincipalIdType),
    RetiringPrincipal: Schema.optionalKey(PrincipalIdType),
    IssuingAccount: Schema.optionalKey(PrincipalIdType),
    Operations: Schema.optionalKey(Schema.Array(GrantOperation)),
    Constraints: Schema.optionalKey(GrantConstraints),
    GranteeServicePrincipal: Schema.optionalKey(ServicePrincipalType),
    RetiringServicePrincipal: Schema.optionalKey(ServicePrincipalType),
  }).annotate({ identifier: "GrantListEntry" }),
);

export type GrantListEntry = typeof GrantListEntry.Type;

export const CreateKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Policy: Schema.optionalKey(PolicyType),
    Description: Schema.optionalKey(DescriptionType),
    KeyUsage: Schema.optionalKey(KeyUsageType),
    CustomerMasterKeySpec: Schema.optionalKey(CustomerMasterKeySpec),
    KeySpec: Schema.optionalKey(KeySpec),
    Origin: Schema.optionalKey(OriginType),
    CustomKeyStoreId: Schema.optionalKey(CustomKeyStoreIdType),
    BypassPolicyLockoutSafetyCheck: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    MultiRegion: Schema.optionalKey(Schema.Boolean),
    XksKeyId: Schema.optionalKey(XksKeyIdType),
  }),
);

export type CreateKeyRequest = typeof CreateKeyRequest.Type;

export const ListResourceTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    NextMarker: Schema.optionalKey(MarkerType),
    Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type ListResourceTagsResponse = typeof ListResourceTagsResponse.Type;

export const ReplicateKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    ReplicaRegion: RegionType,
    Policy: Schema.optionalKey(PolicyType),
    BypassPolicyLockoutSafetyCheck: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Description: Schema.optionalKey(DescriptionType),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type ReplicateKeyRequest = typeof ReplicateKeyRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    Tags: Schema.Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListAliasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Aliases: Schema.optionalKey(Schema.Array(AliasListEntry)),
    NextMarker: Schema.optionalKey(MarkerType),
    Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type ListAliasesResponse = typeof ListAliasesResponse.Type;

export const ListKeysResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Keys: Schema.optionalKey(Schema.Array(KeyListEntry)),
    NextMarker: Schema.optionalKey(MarkerType),
    Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type ListKeysResponse = typeof ListKeysResponse.Type;

export const MultiRegionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MultiRegionKeyType: Schema.optionalKey(MultiRegionKeyType),
    PrimaryKey: Schema.optionalKey(MultiRegionKey),
    ReplicaKeys: Schema.optionalKey(Schema.Array(MultiRegionKey)),
  }).annotate({ identifier: "MultiRegionConfiguration" }),
);

export type MultiRegionConfiguration = typeof MultiRegionConfiguration.Type;

export const DecryptRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CiphertextBlob: Schema.optionalKey(CiphertextType),
    EncryptionContext: Schema.optionalKey(EncryptionContextType),
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    KeyId: Schema.optionalKey(KeyIdType),
    EncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
    Recipient: Schema.optionalKey(RecipientInfo),
    DryRun: Schema.optionalKey(Schema.Boolean),
    DryRunModifiers: Schema.optionalKey(Schema.Array(DryRunModifierType)),
  }),
);

export type DecryptRequest = typeof DecryptRequest.Type;

export const DeriveSharedSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    KeyAgreementAlgorithm: KeyAgreementAlgorithmSpec,
    PublicKey: PublicKeyType,
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Recipient: Schema.optionalKey(RecipientInfo),
  }),
);

export type DeriveSharedSecretRequest = typeof DeriveSharedSecretRequest.Type;

export const GenerateDataKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: KeyIdType,
    EncryptionContext: Schema.optionalKey(EncryptionContextType),
    NumberOfBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
    KeySpec: Schema.optionalKey(DataKeySpec),
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    Recipient: Schema.optionalKey(RecipientInfo),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GenerateDataKeyRequest = typeof GenerateDataKeyRequest.Type;

export const GenerateDataKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EncryptionContext: Schema.optionalKey(EncryptionContextType),
    KeyId: KeyIdType,
    KeyPairSpec: DataKeyPairSpec,
    GrantTokens: Schema.optionalKey(
      Schema.Array(GrantTokenType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    Recipient: Schema.optionalKey(RecipientInfo),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GenerateDataKeyPairRequest = typeof GenerateDataKeyPairRequest.Type;

export const GenerateRandomRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NumberOfBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
    ),
    CustomKeyStoreId: Schema.optionalKey(CustomKeyStoreIdType),
    Recipient: Schema.optionalKey(RecipientInfo),
  }),
);

export type GenerateRandomRequest = typeof GenerateRandomRequest.Type;

export const GetKeyLastUsageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.optionalKey(KeyIdType),
    KeyLastUsage: Schema.optionalKey(KeyLastUsageData),
    TrackingStartDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    KeyCreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type GetKeyLastUsageResponse = typeof GetKeyLastUsageResponse.Type;

export const ListKeyRotationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Rotations: Schema.optionalKey(Schema.Array(RotationsListEntry)),
    NextMarker: Schema.optionalKey(MarkerType),
    Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type ListKeyRotationsResponse = typeof ListKeyRotationsResponse.Type;

export const DescribeCustomKeyStoresResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CustomKeyStores: Schema.optionalKey(
        Schema.Array(CustomKeyStoresListEntry),
      ),
      NextMarker: Schema.optionalKey(MarkerType),
      Truncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
);

export type DescribeCustomKeyStoresResponse =
  typeof DescribeCustomKeyStoresResponse.Type;

export const ListGrantsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Grants: Schema.optionalKey(Schema.Array(GrantListEntry)),
    NextMarker: Schema.optionalKey(MarkerType),
    Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type ListGrantsResponse = typeof ListGrantsResponse.Type;

export const KeyMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AWSAccountId: Schema.optionalKey(Schema.String),
    KeyId: KeyIdType,
    Arn: Schema.optionalKey(ArnType),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    Description: Schema.optionalKey(DescriptionType),
    KeyUsage: Schema.optionalKey(KeyUsageType),
    KeyState: Schema.optionalKey(KeyState),
    DeletionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ValidTo: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Origin: Schema.optionalKey(OriginType),
    CustomKeyStoreId: Schema.optionalKey(CustomKeyStoreIdType),
    CloudHsmClusterId: Schema.optionalKey(CloudHsmClusterIdType),
    ExpirationModel: Schema.optionalKey(ExpirationModelType),
    KeyManager: Schema.optionalKey(KeyManagerType),
    CustomerMasterKeySpec: Schema.optionalKey(CustomerMasterKeySpec),
    KeySpec: Schema.optionalKey(KeySpec),
    EncryptionAlgorithms: Schema.optionalKey(
      Schema.Array(EncryptionAlgorithmSpec),
    ),
    SigningAlgorithms: Schema.optionalKey(Schema.Array(SigningAlgorithmSpec)),
    KeyAgreementAlgorithms: Schema.optionalKey(
      Schema.Array(KeyAgreementAlgorithmSpec),
    ),
    EncapsulationAlgorithms: Schema.optionalKey(
      Schema.Array(EncapsulationAlgorithmSpec),
    ),
    MultiRegion: Schema.optionalKey(Schema.Boolean),
    MultiRegionConfiguration: Schema.optionalKey(MultiRegionConfiguration),
    PendingDeletionWindowInDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
    MacAlgorithms: Schema.optionalKey(Schema.Array(MacAlgorithmSpec)),
    XksKeyConfiguration: Schema.optionalKey(XksKeyConfigurationType),
    CurrentKeyMaterialId: Schema.optionalKey(BackingKeyIdType),
  }).annotate({ identifier: "KeyMetadata" }),
);

export type KeyMetadata = typeof KeyMetadata.Type;

export const CreateKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyMetadata: Schema.optionalKey(KeyMetadata),
  }),
);

export type CreateKeyResponse = typeof CreateKeyResponse.Type;

export const DescribeKeyResponse = CreateKeyResponse;

export type DescribeKeyResponse = typeof DescribeKeyResponse.Type;

export const ReplicateKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReplicaKeyMetadata: Schema.optionalKey(KeyMetadata),
    ReplicaPolicy: Schema.optionalKey(PolicyType),
    ReplicaTags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type ReplicateKeyResponse = typeof ReplicateKeyResponse.Type;
