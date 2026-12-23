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
  makeFilterGroup,
  Never,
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
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:payment-cryptography:[a-z]{2}-[a-z]{1,16}-[0-9]+:[0-9]{12}:(key\\/[0-9a-zA-Z]{16,64}|alias\\/[a-zA-Z0-9/_-]+)$|^alias\\/[a-zA-Z0-9/_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}-[a-z]{1,16}-[0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:mpa:[a-z0-9-]{1,20}:[0-9]{12}:approval-team\\/[a-zA-Z0-9._-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^alias\\/[a-zA-Z0-9/_-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:payment-cryptography:[a-z]{2}-[a-z]{1,16}-[0-9]+:[0-9]{12}:key\\/[0-9a-zA-Z]{16,64}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\[;\\]<>\\u0080-\\uFFFF]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\\.[a-zA-Z0-9-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\[;\\]<>]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(export-token-[0-9a-zA-Z]{16,64})?$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(import-token-[0-9a-zA-Z]{16,64})?$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-fA-F]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:mpa:[a-z0-9-]{1,20}:[0-9]{12}:session\\/[a-zA-Z0-9._-]+\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?:[0-9a-fA-F][0-9a-fA-F])+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-F]{20}$|^[0-9A-F]{24}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-F]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Z]{2}$", "u")),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ServiceQuotaExceededException = ValidationException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ValidationException;

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = ValidationException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceUnavailableException = ValidationException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const GetDefaultKeyReplicationRegionsInput =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type GetDefaultKeyReplicationRegionsInput =
  typeof GetDefaultKeyReplicationRegionsInput.Type;

export const PublicPolicyException = ValidationException;

export type PublicPolicyException = typeof PublicPolicyException.Type;

export const KeyArnOrKeyAliasType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(7),
    isMaxCodePoints(322),
    schemaPattern.annotate({ identifier: "KeyArnOrKeyAliasType" }),
  ),
);

export type KeyArnOrKeyAliasType = typeof KeyArnOrKeyAliasType.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "Region" })),
);

export type Region = typeof Region.Type;

export const MpaOperation = /* @__PURE__ */ initializeSchema(() =>
  Literal("IMPORT_ROOT_PUBLIC_KEY_CERTIFICATE").annotate({
    identifier: "MpaOperation",
  }),
);

export type MpaOperation = typeof MpaOperation.Type;

export const MpaTeamArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "MpaTeamArn" }),
  ),
);

export type MpaTeamArn = typeof MpaTeamArn.Type;

export const MpaRequesterComment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMaxCodePoints(200).annotate({ identifier: "MpaRequesterComment" }),
  ),
);

export type MpaRequesterComment = typeof MpaRequesterComment.Type;

export const AliasName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(7),
    isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "AliasName" }),
  ),
);

export type AliasName = typeof AliasName.Type;

export const KeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(70),
    isMaxCodePoints(150),
    schemaPattern_5.annotate({ identifier: "KeyArn" }),
  ),
);

export type KeyArn = typeof KeyArn.Type;

export const KeyCheckValueAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CMAC"),
    Literal("ANSI_X9_24"),
    Literal("HMAC"),
    Literal("SHA_1"),
  ]).annotate({ identifier: "KeyCheckValueAlgorithm" }),
);

export type KeyCheckValueAlgorithm = typeof KeyCheckValueAlgorithm.Type;

export const DeriveKeyUsage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TR31_B0_BASE_DERIVATION_KEY"),
    Literal("TR31_C0_CARD_VERIFICATION_KEY"),
    Literal("TR31_D0_SYMMETRIC_DATA_ENCRYPTION_KEY"),
    Literal("TR31_E0_EMV_MKEY_APP_CRYPTOGRAMS"),
    Literal("TR31_E1_EMV_MKEY_CONFIDENTIALITY"),
    Literal("TR31_E2_EMV_MKEY_INTEGRITY"),
    Literal("TR31_E4_EMV_MKEY_DYNAMIC_NUMBERS"),
    Literal("TR31_E5_EMV_MKEY_CARD_PERSONALIZATION"),
    Literal("TR31_E6_EMV_MKEY_OTHER"),
    Literal("TR31_K0_KEY_ENCRYPTION_KEY"),
    Literal("TR31_K1_KEY_BLOCK_PROTECTION_KEY"),
    Literal("TR31_M3_ISO_9797_3_MAC_KEY"),
    Literal("TR31_M1_ISO_9797_1_MAC_KEY"),
    Literal("TR31_M6_ISO_9797_5_CMAC_KEY"),
    Literal("TR31_M7_HMAC_KEY"),
    Literal("TR31_P0_PIN_ENCRYPTION_KEY"),
    Literal("TR31_P1_PIN_GENERATION_KEY"),
    Literal("TR31_V1_IBM3624_PIN_VERIFICATION_KEY"),
    Literal("TR31_V2_VISA_PIN_VERIFICATION_KEY"),
  ]).annotate({ identifier: "DeriveKeyUsage" }),
);

export type DeriveKeyUsage = typeof DeriveKeyUsage.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(70),
    isMaxCodePoints(150),
    schemaPattern_5.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const SigningAlgorithmType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SHA224"),
    Literal("SHA256"),
    Literal("SHA384"),
    Literal("SHA512"),
  ]).annotate({ identifier: "SigningAlgorithmType" }),
);

export type SigningAlgorithmType = typeof SigningAlgorithmType.Type;

export const CertificateSubjectType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CommonName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    OrganizationUnit: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_6),
    ),
    Organization: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_6),
    ),
    City: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ),
    Country: optionalKey(
      Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(2),
        schemaPattern_7,
      ),
    ),
    StateOrProvince: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ),
    EmailAddress: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ),
  }).annotate({ identifier: "CertificateSubjectType" }),
);

export type CertificateSubjectType = typeof CertificateSubjectType.Type;

export const CertificateSigningRequestType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(32768),
      schemaPattern_9.annotate({ identifier: "CertificateSigningRequestType" }),
    ),
);

export type CertificateSigningRequestType =
  typeof CertificateSigningRequestType.Type;

export const KeyMaterialType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TR34_KEY_BLOCK"),
    Literal("TR31_KEY_BLOCK"),
    Literal("ROOT_PUBLIC_KEY_CERTIFICATE"),
    Literal("TRUSTED_PUBLIC_KEY_CERTIFICATE"),
    Literal("KEY_CRYPTOGRAM"),
  ]).annotate({ identifier: "KeyMaterialType" }),
);

export type KeyMaterialType = typeof KeyMaterialType.Type;

export const KeyAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TDES_2KEY"),
    Literal("TDES_3KEY"),
    Literal("AES_128"),
    Literal("AES_192"),
    Literal("AES_256"),
    Literal("HMAC_SHA256"),
    Literal("HMAC_SHA384"),
    Literal("HMAC_SHA512"),
    Literal("HMAC_SHA224"),
    Literal("RSA_2048"),
    Literal("RSA_3072"),
    Literal("RSA_4096"),
    Literal("ECC_NIST_P256"),
    Literal("ECC_NIST_P384"),
    Literal("ECC_NIST_P521"),
  ]).annotate({ identifier: "KeyAlgorithm" }),
);

export type KeyAlgorithm = typeof KeyAlgorithm.Type;

export const CertificateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32768),
    schemaPattern_9.annotate({ identifier: "CertificateType" }),
  ),
);

export type CertificateType = typeof CertificateType.Type;

export const ExportTokenId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_10.annotate({ identifier: "ExportTokenId" }),
  ),
);

export type ExportTokenId = typeof ExportTokenId.Type;

export const ImportTokenId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_11.annotate({ identifier: "ImportTokenId" }),
  ),
);

export type ImportTokenId = typeof ImportTokenId.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20480),
    schemaPattern_12.annotate({ identifier: "ResourcePolicy" }),
  ),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8192).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const KeyState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_IN_PROGRESS"),
    Literal("CREATE_COMPLETE"),
    Literal("DELETE_PENDING"),
    Literal("DELETE_COMPLETE"),
  ]).annotate({ identifier: "KeyState" }),
);

export type KeyState = typeof KeyState.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const KeyCheckValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(16),
    schemaPattern_13.annotate({ identifier: "KeyCheckValue" }),
  ),
);

export type KeyCheckValue = typeof KeyCheckValue.Type;

export const KeyOrigin = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EXTERNAL"), Literal("AWS_PAYMENT_CRYPTOGRAPHY")]).annotate({
    identifier: "KeyOrigin",
  }),
);

export type KeyOrigin = typeof KeyOrigin.Type;

export const MultiRegionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PRIMARY"), Literal("REPLICA")]).annotate({
    identifier: "MultiRegionKeyType",
  }),
);

export type MultiRegionKeyType = typeof MultiRegionKeyType.Type;

export const AssociationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("UPDATE_PENDING"),
    Literal("DELETE_PENDING"),
  ]).annotate({ identifier: "AssociationState" }),
);

export type AssociationState = typeof AssociationState.Type;

export const KeyUsage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TR31_B0_BASE_DERIVATION_KEY"),
    Literal("TR31_C0_CARD_VERIFICATION_KEY"),
    Literal("TR31_D0_SYMMETRIC_DATA_ENCRYPTION_KEY"),
    Literal("TR31_D1_ASYMMETRIC_KEY_FOR_DATA_ENCRYPTION"),
    Literal("TR31_E0_EMV_MKEY_APP_CRYPTOGRAMS"),
    Literal("TR31_E1_EMV_MKEY_CONFIDENTIALITY"),
    Literal("TR31_E2_EMV_MKEY_INTEGRITY"),
    Literal("TR31_E4_EMV_MKEY_DYNAMIC_NUMBERS"),
    Literal("TR31_E5_EMV_MKEY_CARD_PERSONALIZATION"),
    Literal("TR31_E6_EMV_MKEY_OTHER"),
    Literal("TR31_K0_KEY_ENCRYPTION_KEY"),
    Literal("TR31_K1_KEY_BLOCK_PROTECTION_KEY"),
    Literal("TR31_K3_ASYMMETRIC_KEY_FOR_KEY_AGREEMENT"),
    Literal("TR31_M0_ISO_16609_MAC_KEY"),
    Literal("TR31_M3_ISO_9797_3_MAC_KEY"),
    Literal("TR31_M1_ISO_9797_1_MAC_KEY"),
    Literal("TR31_M6_ISO_9797_5_CMAC_KEY"),
    Literal("TR31_M7_HMAC_KEY"),
    Literal("TR31_P0_PIN_ENCRYPTION_KEY"),
    Literal("TR31_P1_PIN_GENERATION_KEY"),
    Literal("TR31_S0_ASYMMETRIC_KEY_FOR_DIGITAL_SIGNATURE"),
    Literal("TR31_V1_IBM3624_PIN_VERIFICATION_KEY"),
    Literal("TR31_V2_VISA_PIN_VERIFICATION_KEY"),
    Literal("TR31_K2_TR34_ASYMMETRIC_KEY"),
    Literal("TR31_11_ZKA_MASTER_KEY"),
  ]).annotate({ identifier: "KeyUsage" }),
);

export type KeyUsage = typeof KeyUsage.Type;

export const KeyClass = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SYMMETRIC_KEY"),
    Literal("ASYMMETRIC_KEY_PAIR"),
    Literal("PRIVATE_KEY"),
    Literal("PUBLIC_KEY"),
  ]).annotate({ identifier: "KeyClass" }),
);

export type KeyClass = typeof KeyClass.Type;

export const KeyModesOfUse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Encrypt: optionalKey(Schema_Boolean.annotate({ default: false })),
    Decrypt: optionalKey(Schema_Boolean.annotate({ default: false })),
    Wrap: optionalKey(Schema_Boolean.annotate({ default: false })),
    Unwrap: optionalKey(Schema_Boolean.annotate({ default: false })),
    Generate: optionalKey(Schema_Boolean.annotate({ default: false })),
    Sign: optionalKey(Schema_Boolean.annotate({ default: false })),
    Verify: optionalKey(Schema_Boolean.annotate({ default: false })),
    DeriveKey: optionalKey(Schema_Boolean.annotate({ default: false })),
    NoRestrictions: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "KeyModesOfUse" }),
);

export type KeyModesOfUse = typeof KeyModesOfUse.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const WrappedKeyMaterialFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("KEY_CRYPTOGRAM"),
    Literal("TR31_KEY_BLOCK"),
    Literal("TR34_KEY_BLOCK"),
  ]).annotate({ identifier: "WrappedKeyMaterialFormat" }),
);

export type WrappedKeyMaterialFormat = typeof WrappedKeyMaterialFormat.Type;

export const KeyMaterial = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(32),
    isMaxCodePoints(16384).annotate({ identifier: "KeyMaterial" }),
  ),
);

export type KeyMaterial = typeof KeyMaterial.Type;

export const MpaSessionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_14.annotate({ identifier: "MpaSessionArn" }),
  ),
);

export type MpaSessionArn = typeof MpaSessionArn.Type;

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("APPROVED"),
    Literal("FAILED"),
    Literal("CANCELLED"),
  ]).annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = typeof SessionStatus.Type;

export const MpaStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(1000).annotate({ identifier: "MpaStatusMessage" }),
  ),
);

export type MpaStatusMessage = typeof MpaStatusMessage.Type;

export const Tr34KeyBlockFormat = /* @__PURE__ */ initializeSchema(() =>
  Literal("X9_TR34_2012").annotate({ identifier: "Tr34KeyBlockFormat" }),
);

export type Tr34KeyBlockFormat = typeof Tr34KeyBlockFormat.Type;

export const EvenHexLengthBetween16And32 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(16),
      isMaxCodePoints(32),
      schemaPattern_15.annotate({ identifier: "EvenHexLengthBetween16And32" }),
    ),
);

export type EvenHexLengthBetween16And32 =
  typeof EvenHexLengthBetween16And32.Type;

export const WrappingKeySpec = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RSA_OAEP_SHA_256"), Literal("RSA_OAEP_SHA_512")]).annotate({
    identifier: "WrappingKeySpec",
  }),
);

export type WrappingKeySpec = typeof WrappingKeySpec.Type;

export const SymmetricKeyAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TDES_2KEY"),
    Literal("TDES_3KEY"),
    Literal("AES_128"),
    Literal("AES_192"),
    Literal("AES_256"),
    Literal("HMAC_SHA256"),
    Literal("HMAC_SHA384"),
    Literal("HMAC_SHA512"),
    Literal("HMAC_SHA224"),
  ]).annotate({ identifier: "SymmetricKeyAlgorithm" }),
);

export type SymmetricKeyAlgorithm = typeof SymmetricKeyAlgorithm.Type;

export const KeyDerivationFunction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NIST_SP800"), Literal("ANSI_X963")]).annotate({
    identifier: "KeyDerivationFunction",
  }),
);

export type KeyDerivationFunction = typeof KeyDerivationFunction.Type;

export const KeyDerivationHashAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SHA_256"), Literal("SHA_384"), Literal("SHA_512")]).annotate({
    identifier: "KeyDerivationHashAlgorithm",
  }),
);

export type KeyDerivationHashAlgorithm = typeof KeyDerivationHashAlgorithm.Type;

export const As2805KeyVariant = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TERMINAL_MAJOR_KEY_VARIANT_00"),
    Literal("PIN_ENCRYPTION_KEY_VARIANT_28"),
    Literal("MESSAGE_AUTHENTICATION_KEY_VARIANT_24"),
    Literal("DATA_ENCRYPTION_KEY_VARIANT_22"),
  ]).annotate({ identifier: "As2805KeyVariant" }),
);

export type As2805KeyVariant = typeof As2805KeyVariant.Type;

export const HexLength20Or24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(24),
    schemaPattern_16.annotate({ identifier: "HexLength20Or24" }),
  ),
);

export type HexLength20Or24 = typeof HexLength20Or24.Type;

export const Tr31WrappedKeyBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(56),
    isMaxCodePoints(9984),
    schemaPattern_17.annotate({ identifier: "Tr31WrappedKeyBlock" }),
  ),
);

export type Tr31WrappedKeyBlock = typeof Tr31WrappedKeyBlock.Type;

export const Tr34WrappedKeyBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(2),
    isMaxCodePoints(9984),
    schemaPattern_18.annotate({ identifier: "Tr34WrappedKeyBlock" }),
  ),
);

export type Tr34WrappedKeyBlock = typeof Tr34WrappedKeyBlock.Type;

export const WrappedKeyCryptogram = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(16),
    isMaxCodePoints(4096),
    schemaPattern_18.annotate({ identifier: "WrappedKeyCryptogram" }),
  ),
);

export type WrappedKeyCryptogram = typeof WrappedKeyCryptogram.Type;

export const KeyReplicationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("FAILED"),
    Literal("SYNCHRONIZED"),
  ]).annotate({ identifier: "KeyReplicationState" }),
);

export type KeyReplicationState = typeof KeyReplicationState.Type;

export const KeyExportability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EXPORTABLE"),
    Literal("NON_EXPORTABLE"),
    Literal("SENSITIVE"),
  ]).annotate({ identifier: "KeyExportability" }),
);

export type KeyExportability = typeof KeyExportability.Type;

export const KeyVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(2),
    schemaPattern_19.annotate({ identifier: "KeyVersion" }),
  ),
);

export type KeyVersion = typeof KeyVersion.Type;

export const SharedInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(2048),
    schemaPattern_15.annotate({ identifier: "SharedInformation" }),
  ),
);

export type SharedInformation = typeof SharedInformation.Type;

export const OptionalBlockValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(108),
    schemaPattern_17.annotate({ identifier: "OptionalBlockValue" }),
  ),
);

export type OptionalBlockValue = typeof OptionalBlockValue.Type;

export const DeleteKeyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyIdentifier: KeyArnOrKeyAliasType,
    DeleteKeyInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(3).annotate({
          expected: "a value greater than or equal to 3",
        }),
        isLessThanOrEqualTo(180).annotate({
          expected: "a value less than or equal to 180",
        }),
      ),
    ),
  }),
);

export type DeleteKeyInput = typeof DeleteKeyInput.Type;

export const GetKeyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyIdentifier: KeyArnOrKeyAliasType,
  }),
);

export type GetKeyInput = typeof GetKeyInput.Type;

export const GetPublicKeyCertificateInput = GetKeyInput;

export type GetPublicKeyCertificateInput =
  typeof GetPublicKeyCertificateInput.Type;

export const RestoreKeyInput = GetKeyInput;

export type RestoreKeyInput = typeof RestoreKeyInput.Type;

export const StartKeyUsageInput = GetKeyInput;

export type StartKeyUsageInput = typeof StartKeyUsageInput.Type;

export const StopKeyUsageInput = GetKeyInput;

export type StopKeyUsageInput = typeof StopKeyUsageInput.Type;

export const AddKeyReplicationRegionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyIdentifier: KeyArnOrKeyAliasType,
      ReplicationRegions: Schema_Array(Region),
    }),
);

export type AddKeyReplicationRegionsInput =
  typeof AddKeyReplicationRegionsInput.Type;

export const DisableDefaultKeyReplicationRegionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReplicationRegions: Schema_Array(Region),
    }),
  );

export type DisableDefaultKeyReplicationRegionsInput =
  typeof DisableDefaultKeyReplicationRegionsInput.Type;

export const DisableDefaultKeyReplicationRegionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnabledReplicationRegions: Schema_Array(Region),
    }),
  );

export type DisableDefaultKeyReplicationRegionsOutput =
  typeof DisableDefaultKeyReplicationRegionsOutput.Type;

export const EnableDefaultKeyReplicationRegionsInput =
  DisableDefaultKeyReplicationRegionsInput;

export type EnableDefaultKeyReplicationRegionsInput =
  typeof EnableDefaultKeyReplicationRegionsInput.Type;

export const EnableDefaultKeyReplicationRegionsOutput =
  DisableDefaultKeyReplicationRegionsOutput;

export type EnableDefaultKeyReplicationRegionsOutput =
  typeof EnableDefaultKeyReplicationRegionsOutput.Type;

export const GetDefaultKeyReplicationRegionsOutput =
  DisableDefaultKeyReplicationRegionsOutput;

export type GetDefaultKeyReplicationRegionsOutput =
  typeof GetDefaultKeyReplicationRegionsOutput.Type;

export const RemoveKeyReplicationRegionsInput = AddKeyReplicationRegionsInput;

export type RemoveKeyReplicationRegionsInput =
  typeof RemoveKeyReplicationRegionsInput.Type;

export const GetMpaTeamAssociationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: MpaOperation,
  }),
);

export type GetMpaTeamAssociationInput = typeof GetMpaTeamAssociationInput.Type;

export const AssociateMpaTeamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: MpaOperation,
    MpaTeamArn: MpaTeamArn,
    RequesterComment: optionalKey(MpaRequesterComment),
  }),
);

export type AssociateMpaTeamInput = typeof AssociateMpaTeamInput.Type;

export const DisassociateMpaTeamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: MpaOperation,
    RequesterComment: optionalKey(MpaRequesterComment),
  }),
);

export type DisassociateMpaTeamInput = typeof DisassociateMpaTeamInput.Type;

export const DeleteAliasInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasName: AliasName,
  }),
);

export type DeleteAliasInput = typeof DeleteAliasInput.Type;

export const GetAliasInput = DeleteAliasInput;

export type GetAliasInput = typeof GetAliasInput.Type;

export const CreateAliasInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasName: AliasName,
    KeyArn: optionalKey(KeyArn),
  }),
);

export type CreateAliasInput = typeof CreateAliasInput.Type;

export const UpdateAliasInput = CreateAliasInput;

export type UpdateAliasInput = typeof UpdateAliasInput.Type;

export const Alias = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasName: AliasName,
    KeyArn: optionalKey(KeyArn),
  }).annotate({ identifier: "Alias" }),
);

export type Alias = typeof Alias.Type;

export const DeleteResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
  }),
);

export type DeleteResourcePolicyInput = typeof DeleteResourcePolicyInput.Type;

export const GetResourcePolicyInput = DeleteResourcePolicyInput;

export type GetResourcePolicyInput = typeof GetResourcePolicyInput.Type;

export const GetCertificateSigningRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyIdentifier: KeyArnOrKeyAliasType,
      SigningAlgorithm: SigningAlgorithmType,
      CertificateSubject: CertificateSubjectType,
    }),
  );

export type GetCertificateSigningRequestInput =
  typeof GetCertificateSigningRequestInput.Type;

export const GetCertificateSigningRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateSigningRequest: CertificateSigningRequestType,
    }),
  );

export type GetCertificateSigningRequestOutput =
  typeof GetCertificateSigningRequestOutput.Type;

export const GetParametersForExportInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyMaterialType: KeyMaterialType,
      SigningKeyAlgorithm: KeyAlgorithm,
      ReuseLastGeneratedToken: optionalKey(Schema_Boolean),
    }),
);

export type GetParametersForExportInput =
  typeof GetParametersForExportInput.Type;

export const GetParametersForImportInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyMaterialType: KeyMaterialType,
      WrappingKeyAlgorithm: KeyAlgorithm,
      ReuseLastGeneratedToken: optionalKey(Schema_Boolean),
    }),
);

export type GetParametersForImportInput =
  typeof GetParametersForImportInput.Type;

export const GetPublicKeyCertificateOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyCertificate: CertificateType,
      KeyCertificateChain: CertificateType,
    }),
);

export type GetPublicKeyCertificateOutput =
  typeof GetPublicKeyCertificateOutput.Type;

export const GetParametersForExportOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SigningKeyCertificate: CertificateType,
      SigningKeyCertificateChain: CertificateType,
      SigningKeyAlgorithm: KeyAlgorithm,
      ExportToken: ExportTokenId,
      ParametersValidUntilTimestamp: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
    }),
);

export type GetParametersForExportOutput =
  typeof GetParametersForExportOutput.Type;

export const GetParametersForImportOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WrappingKeyCertificate: CertificateType,
      WrappingKeyCertificateChain: CertificateType,
      WrappingKeyAlgorithm: KeyAlgorithm,
      ImportToken: ImportTokenId,
      ParametersValidUntilTimestamp: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
    }),
);

export type GetParametersForImportOutput =
  typeof GetParametersForImportOutput.Type;

export const GetResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    Policy: ResourcePolicy,
  }),
);

export type GetResourcePolicyOutput = typeof GetResourcePolicyOutput.Type;

export const PutResourcePolicyInput = GetResourcePolicyOutput;

export type PutResourcePolicyInput = typeof PutResourcePolicyInput.Type;

export const PutResourcePolicyOutput = GetResourcePolicyOutput;

export type PutResourcePolicyOutput = typeof PutResourcePolicyOutput.Type;

export const ListAliasesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyArn: optionalKey(KeyArn),
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListAliasesInput = typeof ListAliasesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListKeysInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyState: optionalKey(KeyState),
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListKeysInput = typeof ListKeysInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const KeyAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyUsage: KeyUsage,
    KeyClass: KeyClass,
    KeyAlgorithm: KeyAlgorithm,
    KeyModesOfUse: KeyModesOfUse,
  }).annotate({ identifier: "KeyAttributes" }),
);

export type KeyAttributes = typeof KeyAttributes.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const WrappedKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WrappingKeyArn: KeyArn,
    WrappedKeyMaterialFormat: WrappedKeyMaterialFormat,
    KeyMaterial: KeyMaterial,
    KeyCheckValue: optionalKey(KeyCheckValue),
    KeyCheckValueAlgorithm: optionalKey(KeyCheckValueAlgorithm),
  }).annotate({ identifier: "WrappedKey" }),
);

export type WrappedKey = typeof WrappedKey.Type;

export const MpaStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MpaSessionArn: MpaSessionArn,
    Status: SessionStatus,
    InitiationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StatusMessage: optionalKey(MpaStatusMessage),
  }).annotate({ identifier: "MpaStatus" }),
);

export type MpaStatus = typeof MpaStatus.Type;

export const ExportKeyCryptogram = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateAuthorityPublicKeyIdentifier: KeyArnOrKeyAliasType,
    WrappingKeyCertificate: CertificateType,
    WrappingSpec: optionalKey(WrappingKeySpec),
  }).annotate({ identifier: "ExportKeyCryptogram" }),
);

export type ExportKeyCryptogram = typeof ExportKeyCryptogram.Type;

export const ExportAs2805KeyCryptogram = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WrappingKeyIdentifier: KeyArnOrKeyAliasType,
    As2805KeyVariant: As2805KeyVariant,
  }).annotate({ identifier: "ExportAs2805KeyCryptogram" }),
);

export type ExportAs2805KeyCryptogram = typeof ExportAs2805KeyCryptogram.Type;

export const ExportDukptInitialKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeySerialNumber: HexLength20Or24,
  }).annotate({ identifier: "ExportDukptInitialKey" }),
);

export type ExportDukptInitialKey = typeof ExportDukptInitialKey.Type;

export const ImportTr31KeyBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WrappingKeyIdentifier: KeyArnOrKeyAliasType,
    WrappedKeyBlock: Tr31WrappedKeyBlock,
  }).annotate({ identifier: "ImportTr31KeyBlock" }),
);

export type ImportTr31KeyBlock = typeof ImportTr31KeyBlock.Type;

export const ImportTr34KeyBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateAuthorityPublicKeyIdentifier: KeyArnOrKeyAliasType,
    SigningKeyCertificate: CertificateType,
    ImportToken: optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_11),
    ),
    WrappingKeyIdentifier: optionalKey(KeyArnOrKeyAliasType),
    WrappingKeyCertificate: optionalKey(CertificateType),
    WrappedKeyBlock: Tr34WrappedKeyBlock,
    KeyBlockFormat: Tr34KeyBlockFormat,
    RandomNonce: optionalKey(EvenHexLengthBetween16And32),
  }).annotate({ identifier: "ImportTr34KeyBlock" }),
);

export type ImportTr34KeyBlock = typeof ImportTr34KeyBlock.Type;

export const ImportAs2805KeyCryptogram = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    As2805KeyVariant: As2805KeyVariant,
    KeyModesOfUse: KeyModesOfUse,
    KeyAlgorithm: KeyAlgorithm,
    Exportable: Schema_Boolean,
    WrappingKeyIdentifier: KeyArnOrKeyAliasType,
    WrappedKeyCryptogram: WrappedKeyCryptogram,
  }).annotate({ identifier: "ImportAs2805KeyCryptogram" }),
);

export type ImportAs2805KeyCryptogram = typeof ImportAs2805KeyCryptogram.Type;

export const ReplicationStatusType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: KeyReplicationState,
    StatusMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "ReplicationStatusType" }),
);

export type ReplicationStatusType = typeof ReplicationStatusType.Type;

export const DiffieHellmanDerivationData = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          SharedInformation: SharedInformation,
        }).annotate({ title: "SharedInformation" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DiffieHellmanDerivationData" }),
);

export type DiffieHellmanDerivationData =
  typeof DiffieHellmanDerivationData.Type;

export const OptionalBlocks = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, OptionalBlockValue).check(
    isPropertyNames(
      Schema_String.check(
        makeFilterGroup([
          isMinCodePoints(2),
          isMaxCodePoints(2),
          schemaPattern_19,
        ]).annotate({ format: "password" }),
      ),
    ).annotate({
      identifier: "OptionalBlocks",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OptionalBlocks = typeof OptionalBlocks.Type;

export const CreateAliasOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Alias: Alias,
  }),
);

export type CreateAliasOutput = typeof CreateAliasOutput.Type;

export const GetAliasOutput = CreateAliasOutput;

export type GetAliasOutput = typeof GetAliasOutput.Type;

export const ListAliasesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Aliases: Schema_Array(Alias),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListAliasesOutput = typeof ListAliasesOutput.Type;

export const UpdateAliasOutput = CreateAliasOutput;

export type UpdateAliasOutput = typeof UpdateAliasOutput.Type;

export const KeySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyArn: KeyArn,
    KeyState: KeyState,
    KeyAttributes: KeyAttributes,
    KeyCheckValue: KeyCheckValue,
    Exportable: Schema_Boolean,
    Enabled: Schema_Boolean,
    MultiRegionKeyType: optionalKey(MultiRegionKeyType),
    PrimaryRegion: optionalKey(Region),
  }).annotate({ identifier: "KeySummary" }),
);

export type KeySummary = typeof KeySummary.Type;

export const RootCertificatePublicKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyAttributes: KeyAttributes,
    PublicKeyCertificate: CertificateType,
  }).annotate({ identifier: "RootCertificatePublicKey" }),
);

export type RootCertificatePublicKey = typeof RootCertificatePublicKey.Type;

export const TrustedCertificatePublicKey = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyAttributes: KeyAttributes,
      PublicKeyCertificate: CertificateType,
      CertificateAuthorityPublicKeyIdentifier: KeyArnOrKeyAliasType,
    }).annotate({ identifier: "TrustedCertificatePublicKey" }),
);

export type TrustedCertificatePublicKey =
  typeof TrustedCertificatePublicKey.Type;

export const ImportKeyCryptogram = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyAttributes: KeyAttributes,
    Exportable: Schema_Boolean,
    WrappedKeyCryptogram: WrappedKeyCryptogram,
    ImportToken: ImportTokenId,
    WrappingSpec: optionalKey(WrappingKeySpec),
  }).annotate({ identifier: "ImportKeyCryptogram" }),
);

export type ImportKeyCryptogram = typeof ImportKeyCryptogram.Type;

export const CreateKeyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyAttributes: KeyAttributes,
    KeyCheckValueAlgorithm: optionalKey(KeyCheckValueAlgorithm),
    Exportable: Schema_Boolean,
    Enabled: optionalKey(Schema_Boolean),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
    DeriveKeyUsage: optionalKey(DeriveKeyUsage),
    ReplicationRegions: optionalKey(Schema_Array(Region)),
  }),
);

export type CreateKeyInput = typeof CreateKeyInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ExportKeyOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WrappedKey: optionalKey(WrappedKey),
  }),
);

export type ExportKeyOutput = typeof ExportKeyOutput.Type;

export const MpaTeamAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: MpaOperation,
    MpaTeamArn: MpaTeamArn,
    AssociationState: AssociationState,
    MpaStatus: optionalKey(MpaStatus),
  }).annotate({ identifier: "MpaTeamAssociation" }),
);

export type MpaTeamAssociation = typeof MpaTeamAssociation.Type;

export const ExportAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportDukptInitialKey: optionalKey(ExportDukptInitialKey),
    KeyCheckValueAlgorithm: optionalKey(KeyCheckValueAlgorithm),
  }).annotate({ identifier: "ExportAttributes" }),
);

export type ExportAttributes = typeof ExportAttributes.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ReplicationStatusType).check(
    isPropertyNames(Schema_String.check(schemaPattern_2)).annotate({
      identifier: "ReplicationStatus",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const ImportDiffieHellmanTr31KeyBlock = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PrivateKeyIdentifier: KeyArnOrKeyAliasType,
      CertificateAuthorityPublicKeyIdentifier: KeyArnOrKeyAliasType,
      PublicKeyCertificate: CertificateType,
      DeriveKeyAlgorithm: SymmetricKeyAlgorithm,
      KeyDerivationFunction: KeyDerivationFunction,
      KeyDerivationHashAlgorithm: KeyDerivationHashAlgorithm,
      DerivationData: DiffieHellmanDerivationData,
      WrappedKeyBlock: Tr31WrappedKeyBlock,
    }).annotate({ identifier: "ImportDiffieHellmanTr31KeyBlock" }),
);

export type ImportDiffieHellmanTr31KeyBlock =
  typeof ImportDiffieHellmanTr31KeyBlock.Type;

export const KeyBlockHeaders = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyModesOfUse: optionalKey(KeyModesOfUse),
    KeyExportability: optionalKey(KeyExportability),
    KeyVersion: optionalKey(KeyVersion),
    OptionalBlocks: optionalKey(OptionalBlocks),
  }).annotate({ identifier: "KeyBlockHeaders" }),
);

export type KeyBlockHeaders = typeof KeyBlockHeaders.Type;

export const ListKeysOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Keys: Schema_Array(KeySummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListKeysOutput = typeof ListKeysOutput.Type;

export const AssociateMpaTeamOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MpaTeamAssociation: MpaTeamAssociation,
  }),
);

export type AssociateMpaTeamOutput = typeof AssociateMpaTeamOutput.Type;

export const DisassociateMpaTeamOutput = AssociateMpaTeamOutput;

export type DisassociateMpaTeamOutput = typeof DisassociateMpaTeamOutput.Type;

export const GetMpaTeamAssociationOutput = AssociateMpaTeamOutput;

export type GetMpaTeamAssociationOutput =
  typeof GetMpaTeamAssociationOutput.Type;

export const Key = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyArn: KeyArn,
    KeyAttributes: KeyAttributes,
    KeyCheckValue: KeyCheckValue,
    KeyCheckValueAlgorithm: KeyCheckValueAlgorithm,
    Enabled: Schema_Boolean,
    Exportable: Schema_Boolean,
    KeyState: KeyState,
    KeyOrigin: KeyOrigin,
    CreateTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UsageStartTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UsageStopTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeletePendingTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeleteTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeriveKeyUsage: optionalKey(DeriveKeyUsage),
    MultiRegionKeyType: optionalKey(MultiRegionKeyType),
    PrimaryRegion: optionalKey(Region),
    ReplicationStatus: optionalKey(ReplicationStatus),
    UsingDefaultReplicationRegions: optionalKey(Schema_Boolean),
    MpaStatus: optionalKey(MpaStatus),
  }).annotate({ identifier: "Key" }),
);

export type Key = typeof Key.Type;

export const ImportKeyMaterial = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        RootCertificatePublicKey: RootCertificatePublicKey,
      }).annotate({ title: "RootCertificatePublicKey" }),
      Struct({
        TrustedCertificatePublicKey: TrustedCertificatePublicKey,
      }).annotate({ title: "TrustedCertificatePublicKey" }),
      Struct({
        Tr31KeyBlock: ImportTr31KeyBlock,
      }).annotate({ title: "Tr31KeyBlock" }),
      Struct({
        Tr34KeyBlock: ImportTr34KeyBlock,
      }).annotate({ title: "Tr34KeyBlock" }),
      Struct({
        KeyCryptogram: ImportKeyCryptogram,
      }).annotate({ title: "KeyCryptogram" }),
      Struct({
        DiffieHellmanTr31KeyBlock: ImportDiffieHellmanTr31KeyBlock,
      }).annotate({ title: "DiffieHellmanTr31KeyBlock" }),
      Struct({
        As2805KeyCryptogram: ImportAs2805KeyCryptogram,
      }).annotate({ title: "As2805KeyCryptogram" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ImportKeyMaterial" }),
);

export type ImportKeyMaterial = typeof ImportKeyMaterial.Type;

export const ExportTr31KeyBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WrappingKeyIdentifier: KeyArnOrKeyAliasType,
    KeyBlockHeaders: optionalKey(KeyBlockHeaders),
  }).annotate({ identifier: "ExportTr31KeyBlock" }),
);

export type ExportTr31KeyBlock = typeof ExportTr31KeyBlock.Type;

export const ExportTr34KeyBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateAuthorityPublicKeyIdentifier: KeyArnOrKeyAliasType,
    WrappingKeyCertificate: CertificateType,
    ExportToken: optionalKey(
      Schema_String.annotate({ default: "" }).check(schemaPattern_10),
    ),
    SigningKeyIdentifier: optionalKey(KeyArnOrKeyAliasType),
    SigningKeyCertificate: optionalKey(CertificateType),
    KeyBlockFormat: Tr34KeyBlockFormat,
    RandomNonce: optionalKey(EvenHexLengthBetween16And32),
    KeyBlockHeaders: optionalKey(KeyBlockHeaders),
  }).annotate({ identifier: "ExportTr34KeyBlock" }),
);

export type ExportTr34KeyBlock = typeof ExportTr34KeyBlock.Type;

export const ExportDiffieHellmanTr31KeyBlock = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PrivateKeyIdentifier: KeyArnOrKeyAliasType,
      CertificateAuthorityPublicKeyIdentifier: KeyArnOrKeyAliasType,
      PublicKeyCertificate: CertificateType,
      DeriveKeyAlgorithm: SymmetricKeyAlgorithm,
      KeyDerivationFunction: KeyDerivationFunction,
      KeyDerivationHashAlgorithm: KeyDerivationHashAlgorithm,
      DerivationData: DiffieHellmanDerivationData,
      KeyBlockHeaders: optionalKey(KeyBlockHeaders),
    }).annotate({ identifier: "ExportDiffieHellmanTr31KeyBlock" }),
);

export type ExportDiffieHellmanTr31KeyBlock =
  typeof ExportDiffieHellmanTr31KeyBlock.Type;

export const AddKeyReplicationRegionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: Key,
    }),
);

export type AddKeyReplicationRegionsOutput =
  typeof AddKeyReplicationRegionsOutput.Type;

export const CreateKeyOutput = AddKeyReplicationRegionsOutput;

export type CreateKeyOutput = typeof CreateKeyOutput.Type;

export const DeleteKeyOutput = AddKeyReplicationRegionsOutput;

export type DeleteKeyOutput = typeof DeleteKeyOutput.Type;

export const GetKeyOutput = AddKeyReplicationRegionsOutput;

export type GetKeyOutput = typeof GetKeyOutput.Type;

export const ImportKeyOutput = AddKeyReplicationRegionsOutput;

export type ImportKeyOutput = typeof ImportKeyOutput.Type;

export const RemoveKeyReplicationRegionsOutput = AddKeyReplicationRegionsOutput;

export type RemoveKeyReplicationRegionsOutput =
  typeof RemoveKeyReplicationRegionsOutput.Type;

export const RestoreKeyOutput = AddKeyReplicationRegionsOutput;

export type RestoreKeyOutput = typeof RestoreKeyOutput.Type;

export const StartKeyUsageOutput = AddKeyReplicationRegionsOutput;

export type StartKeyUsageOutput = typeof StartKeyUsageOutput.Type;

export const StopKeyUsageOutput = AddKeyReplicationRegionsOutput;

export type StopKeyUsageOutput = typeof StopKeyUsageOutput.Type;

export const ImportKeyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyMaterial: ImportKeyMaterial,
    KeyCheckValueAlgorithm: optionalKey(KeyCheckValueAlgorithm),
    Enabled: optionalKey(Schema_Boolean),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
    ReplicationRegions: optionalKey(Schema_Array(Region)),
    RequesterComment: optionalKey(MpaRequesterComment),
  }),
);

export type ImportKeyInput = typeof ImportKeyInput.Type;

export const ExportKeyMaterial = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Tr31KeyBlock: ExportTr31KeyBlock,
      }).annotate({ title: "Tr31KeyBlock" }),
      Struct({
        Tr34KeyBlock: ExportTr34KeyBlock,
      }).annotate({ title: "Tr34KeyBlock" }),
      Struct({
        KeyCryptogram: ExportKeyCryptogram,
      }).annotate({ title: "KeyCryptogram" }),
      Struct({
        DiffieHellmanTr31KeyBlock: ExportDiffieHellmanTr31KeyBlock,
      }).annotate({ title: "DiffieHellmanTr31KeyBlock" }),
      Struct({
        As2805KeyCryptogram: ExportAs2805KeyCryptogram,
      }).annotate({ title: "As2805KeyCryptogram" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExportKeyMaterial" }),
);

export type ExportKeyMaterial = typeof ExportKeyMaterial.Type;

export const ExportKeyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyMaterial: ExportKeyMaterial,
    ExportKeyIdentifier: KeyArnOrKeyAliasType,
    ExportAttributes: optionalKey(ExportAttributes),
  }),
);

export type ExportKeyInput = typeof ExportKeyInput.Type;
