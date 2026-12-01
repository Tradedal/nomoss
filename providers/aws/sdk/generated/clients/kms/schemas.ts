// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type CustomKeyStoreType = "AWS_CLOUDHSM" | "EXTERNAL_KEY_STORE";

export const CustomKeyStoreType = Schema.Literals([
  "AWS_CLOUDHSM",
  "EXTERNAL_KEY_STORE",
]).annotate({ identifier: "CustomKeyStoreType" });

export type XksProxyAuthenticationCredentialType = {
  readonly AccessKeyId: string;
  readonly RawSecretAccessKey: string;
};

export const XksProxyAuthenticationCredentialType = Schema.Struct({
  AccessKeyId: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Z2-7]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Z2-7]+$",
      }),
    ),
  RawSecretAccessKey: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(43).annotate({
        expected: "a string with at least 43 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\/+=]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\/+=]+$",
      }),
    ),
}).annotate({ identifier: "XksProxyAuthenticationCredentialType" });

export type XksProxyConnectivityType =
  | "PUBLIC_ENDPOINT"
  | "VPC_ENDPOINT_SERVICE";

export const XksProxyConnectivityType = Schema.Literals([
  "PUBLIC_ENDPOINT",
  "VPC_ENDPOINT_SERVICE",
]).annotate({ identifier: "XksProxyConnectivityType" });

export type GrantOperation =
  | "Decrypt"
  | "Encrypt"
  | "GenerateDataKey"
  | "GenerateDataKeyWithoutPlaintext"
  | "ReEncryptFrom"
  | "ReEncryptTo"
  | "Sign"
  | "Verify"
  | "GetPublicKey"
  | "CreateGrant"
  | "RetireGrant"
  | "DescribeKey"
  | "GenerateDataKeyPair"
  | "GenerateDataKeyPairWithoutPlaintext"
  | "GenerateMac"
  | "VerifyMac"
  | "DeriveSharedSecret"
  | "Encapsulate"
  | "Decapsulate";

export const GrantOperation = Schema.Literals([
  "Decrypt",
  "Encrypt",
  "GenerateDataKey",
  "GenerateDataKeyWithoutPlaintext",
  "ReEncryptFrom",
  "ReEncryptTo",
  "Sign",
  "Verify",
  "GetPublicKey",
  "CreateGrant",
  "RetireGrant",
  "DescribeKey",
  "GenerateDataKeyPair",
  "GenerateDataKeyPairWithoutPlaintext",
  "GenerateMac",
  "VerifyMac",
  "DeriveSharedSecret",
  "Encapsulate",
  "Decapsulate",
]).annotate({ identifier: "GrantOperation" });

export type EncryptionContextType = { readonly [x: string]: string };

export const EncryptionContextType = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "EncryptionContextType",
  }),
);

export type GrantConstraints = {
  readonly EncryptionContextSubset?: EncryptionContextType;
  readonly EncryptionContextEquals?: EncryptionContextType;
  readonly SourceArn?: string;
};

export const GrantConstraints = Schema.Struct({
  EncryptionContextSubset: Schema.optionalKey(EncryptionContextType),
  EncryptionContextEquals: Schema.optionalKey(EncryptionContextType),
  SourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z0-9-]*:[a-z0-9-]+:[a-z0-9-]*:[0-9]{12}:.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z0-9-]*:[a-z0-9-]+:[a-z0-9-]*:[0-9]{12}:.+$",
        }),
      ),
  ),
}).annotate({ identifier: "GrantConstraints" });

export type KeyUsageType =
  | "SIGN_VERIFY"
  | "ENCRYPT_DECRYPT"
  | "GENERATE_VERIFY_MAC"
  | "KEY_AGREEMENT"
  | "ENCAPSULATE_DECAPSULATE";

export const KeyUsageType = Schema.Literals([
  "SIGN_VERIFY",
  "ENCRYPT_DECRYPT",
  "GENERATE_VERIFY_MAC",
  "KEY_AGREEMENT",
  "ENCAPSULATE_DECAPSULATE",
]).annotate({ identifier: "KeyUsageType" });

export type CustomerMasterKeySpec =
  | "RSA_2048"
  | "RSA_3072"
  | "RSA_4096"
  | "ECC_NIST_P256"
  | "ECC_NIST_P384"
  | "ECC_NIST_P521"
  | "ECC_SECG_P256K1"
  | "SYMMETRIC_DEFAULT"
  | "HMAC_224"
  | "HMAC_256"
  | "HMAC_384"
  | "HMAC_512"
  | "SM2";

export const CustomerMasterKeySpec = Schema.Literals([
  "RSA_2048",
  "RSA_3072",
  "RSA_4096",
  "ECC_NIST_P256",
  "ECC_NIST_P384",
  "ECC_NIST_P521",
  "ECC_SECG_P256K1",
  "SYMMETRIC_DEFAULT",
  "HMAC_224",
  "HMAC_256",
  "HMAC_384",
  "HMAC_512",
  "SM2",
]).annotate({ identifier: "CustomerMasterKeySpec" });

export type KeySpec =
  | "RSA_2048"
  | "RSA_3072"
  | "RSA_4096"
  | "ECC_NIST_P256"
  | "ECC_NIST_P384"
  | "ECC_NIST_P521"
  | "ECC_SECG_P256K1"
  | "SYMMETRIC_DEFAULT"
  | "HMAC_224"
  | "HMAC_256"
  | "HMAC_384"
  | "HMAC_512"
  | "SM2"
  | "ML_DSA_44"
  | "ML_DSA_65"
  | "ML_DSA_87"
  | "ECC_NIST_EDWARDS25519"
  | "ML_KEM_512"
  | "ML_KEM_768"
  | "ML_KEM_1024";

export const KeySpec = Schema.Literals([
  "RSA_2048",
  "RSA_3072",
  "RSA_4096",
  "ECC_NIST_P256",
  "ECC_NIST_P384",
  "ECC_NIST_P521",
  "ECC_SECG_P256K1",
  "SYMMETRIC_DEFAULT",
  "HMAC_224",
  "HMAC_256",
  "HMAC_384",
  "HMAC_512",
  "SM2",
  "ML_DSA_44",
  "ML_DSA_65",
  "ML_DSA_87",
  "ECC_NIST_EDWARDS25519",
  "ML_KEM_512",
  "ML_KEM_768",
  "ML_KEM_1024",
]).annotate({ identifier: "KeySpec" });

export type OriginType =
  | "AWS_KMS"
  | "EXTERNAL"
  | "AWS_CLOUDHSM"
  | "EXTERNAL_KEY_STORE";

export const OriginType = Schema.Literals([
  "AWS_KMS",
  "EXTERNAL",
  "AWS_CLOUDHSM",
  "EXTERNAL_KEY_STORE",
]).annotate({ identifier: "OriginType" });

export type Tag = { readonly TagKey: string; readonly TagValue: string };

export const Tag = Schema.Struct({
  TagKey: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  TagValue: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });

export type KeyState =
  | "Creating"
  | "Enabled"
  | "Disabled"
  | "PendingDeletion"
  | "PendingImport"
  | "PendingReplicaDeletion"
  | "Unavailable"
  | "Updating";

export const KeyState = Schema.Literals([
  "Creating",
  "Enabled",
  "Disabled",
  "PendingDeletion",
  "PendingImport",
  "PendingReplicaDeletion",
  "Unavailable",
  "Updating",
]).annotate({ identifier: "KeyState" });

export type ExpirationModelType =
  | "KEY_MATERIAL_EXPIRES"
  | "KEY_MATERIAL_DOES_NOT_EXPIRE";

export const ExpirationModelType = Schema.Literals([
  "KEY_MATERIAL_EXPIRES",
  "KEY_MATERIAL_DOES_NOT_EXPIRE",
]).annotate({ identifier: "ExpirationModelType" });

export type KeyManagerType = "AWS" | "CUSTOMER";

export const KeyManagerType = Schema.Literals(["AWS", "CUSTOMER"]).annotate({
  identifier: "KeyManagerType",
});

export type EncryptionAlgorithmSpec =
  | "SYMMETRIC_DEFAULT"
  | "RSAES_OAEP_SHA_1"
  | "RSAES_OAEP_SHA_256"
  | "SM2PKE";

export const EncryptionAlgorithmSpec = Schema.Literals([
  "SYMMETRIC_DEFAULT",
  "RSAES_OAEP_SHA_1",
  "RSAES_OAEP_SHA_256",
  "SM2PKE",
]).annotate({ identifier: "EncryptionAlgorithmSpec" });

export type SigningAlgorithmSpec =
  | "RSASSA_PSS_SHA_256"
  | "RSASSA_PSS_SHA_384"
  | "RSASSA_PSS_SHA_512"
  | "RSASSA_PKCS1_V1_5_SHA_256"
  | "RSASSA_PKCS1_V1_5_SHA_384"
  | "RSASSA_PKCS1_V1_5_SHA_512"
  | "ECDSA_SHA_256"
  | "ECDSA_SHA_384"
  | "ECDSA_SHA_512"
  | "SM2DSA"
  | "ML_DSA_SHAKE_256"
  | "ED25519_SHA_512"
  | "ED25519_PH_SHA_512";

export const SigningAlgorithmSpec = Schema.Literals([
  "RSASSA_PSS_SHA_256",
  "RSASSA_PSS_SHA_384",
  "RSASSA_PSS_SHA_512",
  "RSASSA_PKCS1_V1_5_SHA_256",
  "RSASSA_PKCS1_V1_5_SHA_384",
  "RSASSA_PKCS1_V1_5_SHA_512",
  "ECDSA_SHA_256",
  "ECDSA_SHA_384",
  "ECDSA_SHA_512",
  "SM2DSA",
  "ML_DSA_SHAKE_256",
  "ED25519_SHA_512",
  "ED25519_PH_SHA_512",
]).annotate({ identifier: "SigningAlgorithmSpec" });

export type KeyAgreementAlgorithmSpec = "ECDH";

export const KeyAgreementAlgorithmSpec = Schema.Literal("ECDH").annotate({
  identifier: "KeyAgreementAlgorithmSpec",
});

export type EncapsulationAlgorithmSpec = "ML_KEM";

export const EncapsulationAlgorithmSpec = Schema.Literal("ML_KEM").annotate({
  identifier: "EncapsulationAlgorithmSpec",
});

export type MultiRegionKeyType = "PRIMARY" | "REPLICA";

export const MultiRegionKeyType = Schema.Literals([
  "PRIMARY",
  "REPLICA",
]).annotate({ identifier: "MultiRegionKeyType" });

export type MultiRegionKey = {
  readonly Arn?: string;
  readonly Region?: string;
};

export const MultiRegionKey = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([a-z]+-){2,3}\\d+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d+$",
        }),
      ),
  ),
}).annotate({ identifier: "MultiRegionKey" });

export type MultiRegionConfiguration = {
  readonly MultiRegionKeyType?: MultiRegionKeyType;
  readonly PrimaryKey?: MultiRegionKey;
  readonly ReplicaKeys?: globalThis.ReadonlyArray<MultiRegionKey>;
};

export const MultiRegionConfiguration = Schema.Struct({
  MultiRegionKeyType: Schema.optionalKey(MultiRegionKeyType),
  PrimaryKey: Schema.optionalKey(MultiRegionKey),
  ReplicaKeys: Schema.optionalKey(Schema.Array(MultiRegionKey)),
}).annotate({ identifier: "MultiRegionConfiguration" });

export type MacAlgorithmSpec =
  | "HMAC_SHA_224"
  | "HMAC_SHA_256"
  | "HMAC_SHA_384"
  | "HMAC_SHA_512";

export const MacAlgorithmSpec = Schema.Literals([
  "HMAC_SHA_224",
  "HMAC_SHA_256",
  "HMAC_SHA_384",
  "HMAC_SHA_512",
]).annotate({ identifier: "MacAlgorithmSpec" });

export type XksKeyConfigurationType = { readonly Id?: string };

export const XksKeyConfigurationType = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9-_.]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-_.]+$",
        }),
      ),
  ),
}).annotate({ identifier: "XksKeyConfigurationType" });

export type KeyMetadata = {
  readonly AWSAccountId?: string;
  readonly KeyId: string;
  readonly Arn?: string;
  readonly CreationDate?: number;
  readonly Enabled?: boolean;
  readonly Description?: string;
  readonly KeyUsage?: KeyUsageType;
  readonly KeyState?: KeyState;
  readonly DeletionDate?: number;
  readonly ValidTo?: number;
  readonly Origin?: OriginType;
  readonly CustomKeyStoreId?: string;
  readonly CloudHsmClusterId?: string;
  readonly ExpirationModel?: ExpirationModelType;
  readonly KeyManager?: KeyManagerType;
  readonly CustomerMasterKeySpec?: CustomerMasterKeySpec;
  readonly KeySpec?: KeySpec;
  readonly EncryptionAlgorithms?: globalThis.ReadonlyArray<EncryptionAlgorithmSpec>;
  readonly SigningAlgorithms?: globalThis.ReadonlyArray<SigningAlgorithmSpec>;
  readonly KeyAgreementAlgorithms?: globalThis.ReadonlyArray<KeyAgreementAlgorithmSpec>;
  readonly EncapsulationAlgorithms?: globalThis.ReadonlyArray<EncapsulationAlgorithmSpec>;
  readonly MultiRegion?: boolean;
  readonly MultiRegionConfiguration?: MultiRegionConfiguration;
  readonly PendingDeletionWindowInDays?: number;
  readonly MacAlgorithms?: globalThis.ReadonlyArray<MacAlgorithmSpec>;
  readonly XksKeyConfiguration?: XksKeyConfigurationType;
  readonly CurrentKeyMaterialId?: string;
};

export const KeyMetadata = Schema.Struct({
  AWSAccountId: Schema.optionalKey(Schema.String),
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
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
  CustomKeyStoreId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  CloudHsmClusterId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(19).annotate({
        expected: "a string with at least 19 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^cluster-[2-7a-zA-Z]{11,16}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^cluster-[2-7a-zA-Z]{11,16}$",
        }),
      ),
  ),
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
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
  ),
  MacAlgorithms: Schema.optionalKey(Schema.Array(MacAlgorithmSpec)),
  XksKeyConfiguration: Schema.optionalKey(XksKeyConfigurationType),
  CurrentKeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
}).annotate({ identifier: "KeyMetadata" });

export type KeyEncryptionMechanism = "RSAES_OAEP_SHA_256";

export const KeyEncryptionMechanism = Schema.Literal(
  "RSAES_OAEP_SHA_256",
).annotate({ identifier: "KeyEncryptionMechanism" });

export type RecipientInfo = {
  readonly KeyEncryptionAlgorithm?: KeyEncryptionMechanism;
  readonly AttestationDocument?: string;
};

export const RecipientInfo = Schema.Struct({
  KeyEncryptionAlgorithm: Schema.optionalKey(KeyEncryptionMechanism),
  AttestationDocument: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
}).annotate({ identifier: "RecipientInfo" });

export type DryRunModifierType = "IGNORE_CIPHERTEXT";

export const DryRunModifierType = Schema.Literal("IGNORE_CIPHERTEXT").annotate({
  identifier: "DryRunModifierType",
});

export type ConnectionStateType =
  | "CONNECTED"
  | "CONNECTING"
  | "FAILED"
  | "DISCONNECTED"
  | "DISCONNECTING";

export const ConnectionStateType = Schema.Literals([
  "CONNECTED",
  "CONNECTING",
  "FAILED",
  "DISCONNECTED",
  "DISCONNECTING",
]).annotate({ identifier: "ConnectionStateType" });

export type ConnectionErrorCodeType =
  | "INVALID_CREDENTIALS"
  | "CLUSTER_NOT_FOUND"
  | "NETWORK_ERRORS"
  | "INTERNAL_ERROR"
  | "INSUFFICIENT_CLOUDHSM_HSMS"
  | "USER_LOCKED_OUT"
  | "USER_NOT_FOUND"
  | "USER_LOGGED_IN"
  | "SUBNET_NOT_FOUND"
  | "INSUFFICIENT_FREE_ADDRESSES_IN_SUBNET"
  | "XKS_PROXY_ACCESS_DENIED"
  | "XKS_PROXY_NOT_REACHABLE"
  | "XKS_VPC_ENDPOINT_SERVICE_NOT_FOUND"
  | "XKS_PROXY_INVALID_RESPONSE"
  | "XKS_PROXY_INVALID_CONFIGURATION"
  | "XKS_VPC_ENDPOINT_SERVICE_INVALID_CONFIGURATION"
  | "XKS_PROXY_TIMED_OUT"
  | "XKS_PROXY_INVALID_TLS_CONFIGURATION";

export const ConnectionErrorCodeType = Schema.Literals([
  "INVALID_CREDENTIALS",
  "CLUSTER_NOT_FOUND",
  "NETWORK_ERRORS",
  "INTERNAL_ERROR",
  "INSUFFICIENT_CLOUDHSM_HSMS",
  "USER_LOCKED_OUT",
  "USER_NOT_FOUND",
  "USER_LOGGED_IN",
  "SUBNET_NOT_FOUND",
  "INSUFFICIENT_FREE_ADDRESSES_IN_SUBNET",
  "XKS_PROXY_ACCESS_DENIED",
  "XKS_PROXY_NOT_REACHABLE",
  "XKS_VPC_ENDPOINT_SERVICE_NOT_FOUND",
  "XKS_PROXY_INVALID_RESPONSE",
  "XKS_PROXY_INVALID_CONFIGURATION",
  "XKS_VPC_ENDPOINT_SERVICE_INVALID_CONFIGURATION",
  "XKS_PROXY_TIMED_OUT",
  "XKS_PROXY_INVALID_TLS_CONFIGURATION",
]).annotate({ identifier: "ConnectionErrorCodeType" });

export type XksProxyConfigurationType = {
  readonly Connectivity?: XksProxyConnectivityType;
  readonly AccessKeyId?: string;
  readonly UriEndpoint?: string;
  readonly UriPath?: string;
  readonly VpcEndpointServiceName?: string;
  readonly VpcEndpointServiceOwner?: string;
};

export const XksProxyConfigurationType = Schema.Struct({
  Connectivity: Schema.optionalKey(XksProxyConnectivityType),
  AccessKeyId: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[A-Z2-7]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[A-Z2-7]+$",
        }),
      ),
  ),
  UriEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^https:\\/\\/[a-zA-Z0-9.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^https:\\/\\/[a-zA-Z0-9.-]+$",
        }),
      ),
  ),
  UriPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\/[a-zA-Z0-9\\/_-]+\\/kms\\/xks\\/v\\d{1,2})$|^(\\/kms\\/xks\\/v\\d{1,2})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\/[a-zA-Z0-9\\/_-]+\\/kms\\/xks\\/v\\d{1,2})$|^(\\/kms\\/xks\\/v\\d{1,2})$",
        }),
      ),
  ),
  VpcEndpointServiceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(com|eu)\\.amazonaws\\.vpce\\.([a-z]+-){2,3}\\d+\\.vpce-svc-[0-9a-z]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(com|eu)\\.amazonaws\\.vpce\\.([a-z]+-){2,3}\\d+\\.vpce-svc-[0-9a-z]+$",
        }),
      ),
  ),
  VpcEndpointServiceOwner: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
  ),
}).annotate({ identifier: "XksProxyConfigurationType" });

export type CustomKeyStoresListEntry = {
  readonly CustomKeyStoreId?: string;
  readonly CustomKeyStoreName?: string;
  readonly CloudHsmClusterId?: string;
  readonly TrustAnchorCertificate?: string;
  readonly ConnectionState?: ConnectionStateType;
  readonly ConnectionErrorCode?: ConnectionErrorCodeType;
  readonly CreationDate?: number;
  readonly CustomKeyStoreType?: CustomKeyStoreType;
  readonly XksProxyConfiguration?: XksProxyConfigurationType;
};

export const CustomKeyStoresListEntry = Schema.Struct({
  CustomKeyStoreId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  CustomKeyStoreName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  CloudHsmClusterId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(19).annotate({
        expected: "a string with at least 19 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^cluster-[2-7a-zA-Z]{11,16}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^cluster-[2-7a-zA-Z]{11,16}$",
        }),
      ),
  ),
  TrustAnchorCertificate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
  ConnectionState: Schema.optionalKey(ConnectionStateType),
  ConnectionErrorCode: Schema.optionalKey(ConnectionErrorCodeType),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CustomKeyStoreType: Schema.optionalKey(CustomKeyStoreType),
  XksProxyConfiguration: Schema.optionalKey(XksProxyConfigurationType),
}).annotate({ identifier: "CustomKeyStoresListEntry" });

export type DataKeySpec = "AES_256" | "AES_128";

export const DataKeySpec = Schema.Literals(["AES_256", "AES_128"]).annotate({
  identifier: "DataKeySpec",
});

export type DataKeyPairSpec =
  | "RSA_2048"
  | "RSA_3072"
  | "RSA_4096"
  | "ECC_NIST_P256"
  | "ECC_NIST_P384"
  | "ECC_NIST_P521"
  | "ECC_SECG_P256K1"
  | "SM2"
  | "ECC_NIST_EDWARDS25519"
  | "ML_KEM_512"
  | "ML_KEM_768"
  | "ML_KEM_1024";

export const DataKeyPairSpec = Schema.Literals([
  "RSA_2048",
  "RSA_3072",
  "RSA_4096",
  "ECC_NIST_P256",
  "ECC_NIST_P384",
  "ECC_NIST_P521",
  "ECC_SECG_P256K1",
  "SM2",
  "ECC_NIST_EDWARDS25519",
  "ML_KEM_512",
  "ML_KEM_768",
  "ML_KEM_1024",
]).annotate({ identifier: "DataKeyPairSpec" });

export type KeyLastUsageTrackingOperation =
  | "Decrypt"
  | "DeriveSharedSecret"
  | "Encrypt"
  | "GenerateDataKey"
  | "GenerateDataKeyPair"
  | "GenerateDataKeyPairWithoutPlaintext"
  | "GenerateDataKeyWithoutPlaintext"
  | "GenerateMac"
  | "ReEncrypt"
  | "Sign"
  | "Verify"
  | "VerifyMac"
  | "Encapsulate"
  | "Decapsulate";

export const KeyLastUsageTrackingOperation = Schema.Literals([
  "Decrypt",
  "DeriveSharedSecret",
  "Encrypt",
  "GenerateDataKey",
  "GenerateDataKeyPair",
  "GenerateDataKeyPairWithoutPlaintext",
  "GenerateDataKeyWithoutPlaintext",
  "GenerateMac",
  "ReEncrypt",
  "Sign",
  "Verify",
  "VerifyMac",
  "Encapsulate",
  "Decapsulate",
]).annotate({ identifier: "KeyLastUsageTrackingOperation" });

export type KeyLastUsageData = {
  readonly Operation?: KeyLastUsageTrackingOperation;
  readonly Timestamp?: number;
  readonly CloudTrailEventId?: string;
  readonly KmsRequestId?: string;
};

export const KeyLastUsageData = Schema.Struct({
  Operation: Schema.optionalKey(KeyLastUsageTrackingOperation),
  Timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CloudTrailEventId: Schema.optionalKey(Schema.String),
  KmsRequestId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KeyLastUsageData" });

export type AlgorithmSpec =
  | "RSAES_PKCS1_V1_5"
  | "RSAES_OAEP_SHA_1"
  | "RSAES_OAEP_SHA_256"
  | "RSA_AES_KEY_WRAP_SHA_1"
  | "RSA_AES_KEY_WRAP_SHA_256"
  | "SM2PKE";

export const AlgorithmSpec = Schema.Literals([
  "RSAES_PKCS1_V1_5",
  "RSAES_OAEP_SHA_1",
  "RSAES_OAEP_SHA_256",
  "RSA_AES_KEY_WRAP_SHA_1",
  "RSA_AES_KEY_WRAP_SHA_256",
  "SM2PKE",
]).annotate({ identifier: "AlgorithmSpec" });

export type WrappingKeySpec = "RSA_2048" | "RSA_3072" | "RSA_4096" | "SM2";

export const WrappingKeySpec = Schema.Literals([
  "RSA_2048",
  "RSA_3072",
  "RSA_4096",
  "SM2",
]).annotate({ identifier: "WrappingKeySpec" });

export type ImportType = "NEW_KEY_MATERIAL" | "EXISTING_KEY_MATERIAL";

export const ImportType = Schema.Literals([
  "NEW_KEY_MATERIAL",
  "EXISTING_KEY_MATERIAL",
]).annotate({ identifier: "ImportType" });

export type AliasListEntry = {
  readonly AliasName?: string;
  readonly AliasArn?: string;
  readonly TargetKeyId?: string;
  readonly CreationDate?: number;
  readonly LastUpdatedDate?: number;
};

export const AliasListEntry = Schema.Struct({
  AliasName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:/_-]+$",
        }),
      ),
  ),
  AliasArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  TargetKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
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
}).annotate({ identifier: "AliasListEntry" });

export type GrantListEntry = {
  readonly KeyId?: string;
  readonly GrantId?: string;
  readonly Name?: string;
  readonly CreationDate?: number;
  readonly GranteePrincipal?: string;
  readonly RetiringPrincipal?: string;
  readonly IssuingAccount?: string;
  readonly Operations?: globalThis.ReadonlyArray<GrantOperation>;
  readonly Constraints?: GrantConstraints;
  readonly GranteeServicePrincipal?: string;
  readonly RetiringServicePrincipal?: string;
};

export const GrantListEntry = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  GrantId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:/_-]+$",
        }),
      ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  GranteePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=,.@:/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=,.@:/-]+$",
        }),
      ),
  ),
  RetiringPrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=,.@:/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=,.@:/-]+$",
        }),
      ),
  ),
  IssuingAccount: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=,.@:/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=,.@:/-]+$",
        }),
      ),
  ),
  Operations: Schema.optionalKey(Schema.Array(GrantOperation)),
  Constraints: Schema.optionalKey(GrantConstraints),
  GranteeServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
        }),
      ),
  ),
  RetiringServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
        }),
      ),
  ),
}).annotate({ identifier: "GrantListEntry" });

export type IncludeKeyMaterial = "ALL_KEY_MATERIAL" | "ROTATIONS_ONLY";

export const IncludeKeyMaterial = Schema.Literals([
  "ALL_KEY_MATERIAL",
  "ROTATIONS_ONLY",
]).annotate({ identifier: "IncludeKeyMaterial" });

export type ImportState = "IMPORTED" | "PENDING_IMPORT";

export const ImportState = Schema.Literals([
  "IMPORTED",
  "PENDING_IMPORT",
]).annotate({ identifier: "ImportState" });

export type KeyMaterialState =
  | "NON_CURRENT"
  | "CURRENT"
  | "PENDING_ROTATION"
  | "PENDING_MULTI_REGION_IMPORT_AND_ROTATION";

export const KeyMaterialState = Schema.Literals([
  "NON_CURRENT",
  "CURRENT",
  "PENDING_ROTATION",
  "PENDING_MULTI_REGION_IMPORT_AND_ROTATION",
]).annotate({ identifier: "KeyMaterialState" });

export type RotationType = "AUTOMATIC" | "ON_DEMAND";

export const RotationType = Schema.Literals([
  "AUTOMATIC",
  "ON_DEMAND",
]).annotate({ identifier: "RotationType" });

export type RotationsListEntry = {
  readonly KeyId?: string;
  readonly KeyMaterialId?: string;
  readonly KeyMaterialDescription?: string;
  readonly ImportState?: ImportState;
  readonly KeyMaterialState?: KeyMaterialState;
  readonly ExpirationModel?: ExpirationModelType;
  readonly ValidTo?: number;
  readonly RotationDate?: number;
  readonly RotationType?: RotationType;
};

export const RotationsListEntry = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
  KeyMaterialDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:/_\\s.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:/_\\s.-]+$",
        }),
      ),
  ),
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
}).annotate({ identifier: "RotationsListEntry" });

export type KeyListEntry = {
  readonly KeyId?: string;
  readonly KeyArn?: string;
};

export const KeyListEntry = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
}).annotate({ identifier: "KeyListEntry" });

export type MessageType = "RAW" | "DIGEST" | "EXTERNAL_MU";

export const MessageType = Schema.Literals([
  "RAW",
  "DIGEST",
  "EXTERNAL_MU",
]).annotate({ identifier: "MessageType" });

export type CancelKeyDeletionRequest = { readonly KeyId: string };

export const CancelKeyDeletionRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type CancelKeyDeletionResponse = { readonly KeyId?: string };

export const CancelKeyDeletionResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type InvalidArnException = { readonly message?: string };

export const InvalidArnException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NotFoundException = { readonly message?: string };

export const NotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KMSInvalidStateException = { readonly message?: string };

export const KMSInvalidStateException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KMSInternalException = { readonly message?: string };

export const KMSInternalException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DependencyTimeoutException = { readonly message?: string };

export const DependencyTimeoutException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ConnectCustomKeyStoreRequest = {
  readonly CustomKeyStoreId: string;
};

export const ConnectCustomKeyStoreRequest = Schema.Struct({
  CustomKeyStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type CloudHsmClusterInvalidConfigurationException = {
  readonly message?: string;
};

export const CloudHsmClusterInvalidConfigurationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CloudHsmClusterNotActiveException = { readonly message?: string };

export const CloudHsmClusterNotActiveException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CustomKeyStoreInvalidStateException = { readonly message?: string };

export const CustomKeyStoreInvalidStateException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CustomKeyStoreNotFoundException = { readonly message?: string };

export const CustomKeyStoreNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateAliasRequest = {
  readonly AliasName: string;
  readonly TargetKeyId: string;
};

export const CreateAliasRequest = Schema.Struct({
  AliasName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9:/_-]+$",
      }),
    ),
  TargetKeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type InvalidAliasNameException = { readonly message?: string };

export const InvalidAliasNameException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AlreadyExistsException = { readonly message?: string };

export const AlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateCustomKeyStoreRequest = {
  readonly CustomKeyStoreName: string;
  readonly CloudHsmClusterId?: string;
  readonly TrustAnchorCertificate?: string;
  readonly KeyStorePassword?: string;
  readonly CustomKeyStoreType?: CustomKeyStoreType;
  readonly XksProxyUriEndpoint?: string;
  readonly XksProxyUriPath?: string;
  readonly XksProxyVpcEndpointServiceName?: string;
  readonly XksProxyVpcEndpointServiceOwner?: string;
  readonly XksProxyAuthenticationCredential?: XksProxyAuthenticationCredentialType;
  readonly XksProxyConnectivity?: XksProxyConnectivityType;
};

export const CreateCustomKeyStoreRequest = Schema.Struct({
  CustomKeyStoreName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  CloudHsmClusterId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(19).annotate({
        expected: "a string with at least 19 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^cluster-[2-7a-zA-Z]{11,16}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^cluster-[2-7a-zA-Z]{11,16}$",
        }),
      ),
  ),
  TrustAnchorCertificate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
  KeyStorePassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(7).annotate({
          expected: "a string with at least 7 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
  ),
  CustomKeyStoreType: Schema.optionalKey(CustomKeyStoreType),
  XksProxyUriEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^https:\\/\\/[a-zA-Z0-9.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^https:\\/\\/[a-zA-Z0-9.-]+$",
        }),
      ),
  ),
  XksProxyUriPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\/[a-zA-Z0-9\\/_-]+\\/kms\\/xks\\/v\\d{1,2})$|^(\\/kms\\/xks\\/v\\d{1,2})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\/[a-zA-Z0-9\\/_-]+\\/kms\\/xks\\/v\\d{1,2})$|^(\\/kms\\/xks\\/v\\d{1,2})$",
        }),
      ),
  ),
  XksProxyVpcEndpointServiceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(com|eu)\\.amazonaws\\.vpce\\.([a-z]+-){2,3}\\d+\\.vpce-svc-[0-9a-z]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(com|eu)\\.amazonaws\\.vpce\\.([a-z]+-){2,3}\\d+\\.vpce-svc-[0-9a-z]+$",
        }),
      ),
  ),
  XksProxyVpcEndpointServiceOwner: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
  ),
  XksProxyAuthenticationCredential: Schema.optionalKey(
    XksProxyAuthenticationCredentialType,
  ),
  XksProxyConnectivity: Schema.optionalKey(XksProxyConnectivityType),
});

export type CreateCustomKeyStoreResponse = {
  readonly CustomKeyStoreId?: string;
};

export const CreateCustomKeyStoreResponse = Schema.Struct({
  CustomKeyStoreId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});

export type CloudHsmClusterInUseException = { readonly message?: string };

export const CloudHsmClusterInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CloudHsmClusterNotFoundException = { readonly message?: string };

export const CloudHsmClusterNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CustomKeyStoreNameInUseException = { readonly message?: string };

export const CustomKeyStoreNameInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IncorrectTrustAnchorException = { readonly message?: string };

export const IncorrectTrustAnchorException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type XksProxyIncorrectAuthenticationCredentialException = {
  readonly message?: string;
};

export const XksProxyIncorrectAuthenticationCredentialException = Schema.Struct(
  { message: Schema.optionalKey(Schema.String) },
);

export type XksProxyInvalidConfigurationException = {
  readonly message?: string;
};

export const XksProxyInvalidConfigurationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type XksProxyInvalidResponseException = { readonly message?: string };

export const XksProxyInvalidResponseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type XksProxyUriEndpointInUseException = { readonly message?: string };

export const XksProxyUriEndpointInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type XksProxyUriInUseException = { readonly message?: string };

export const XksProxyUriInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type XksProxyUriUnreachableException = { readonly message?: string };

export const XksProxyUriUnreachableException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type XksProxyVpcEndpointServiceInUseException = {
  readonly message?: string;
};

export const XksProxyVpcEndpointServiceInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type XksProxyVpcEndpointServiceInvalidConfigurationException = {
  readonly message?: string;
};

export const XksProxyVpcEndpointServiceInvalidConfigurationException =
  Schema.Struct({ message: Schema.optionalKey(Schema.String) });

export type XksProxyVpcEndpointServiceNotFoundException = {
  readonly message?: string;
};

export const XksProxyVpcEndpointServiceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateGrantRequest = {
  readonly KeyId: string;
  readonly GranteePrincipal?: string;
  readonly RetiringPrincipal?: string;
  readonly Operations: globalThis.ReadonlyArray<GrantOperation>;
  readonly Constraints?: GrantConstraints;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly Name?: string;
  readonly DryRun?: boolean;
  readonly GranteeServicePrincipal?: string;
  readonly RetiringServicePrincipal?: string;
};

export const CreateGrantRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  GranteePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=,.@:/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=,.@:/-]+$",
        }),
      ),
  ),
  RetiringPrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=,.@:/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=,.@:/-]+$",
        }),
      ),
  ),
  Operations: Schema.Array(GrantOperation),
  Constraints: Schema.optionalKey(GrantConstraints),
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:/_-]+$",
        }),
      ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
  GranteeServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
        }),
      ),
  ),
  RetiringServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
        }),
      ),
  ),
});

export type CreateGrantResponse = {
  readonly GrantToken?: string;
  readonly GrantId?: string;
};

export const CreateGrantResponse = Schema.Struct({
  GrantToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
  GrantId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type InvalidGrantTokenException = { readonly message?: string };

export const InvalidGrantTokenException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DisabledException = { readonly message?: string };

export const DisabledException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DryRunOperationException = { readonly message?: string };

export const DryRunOperationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateKeyRequest = {
  readonly Policy?: string;
  readonly Description?: string;
  readonly KeyUsage?: KeyUsageType;
  readonly CustomerMasterKeySpec?: CustomerMasterKeySpec;
  readonly KeySpec?: KeySpec;
  readonly Origin?: OriginType;
  readonly CustomKeyStoreId?: string;
  readonly BypassPolicyLockoutSafetyCheck?: boolean;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly MultiRegion?: boolean;
  readonly XksKeyId?: string;
};

export const CreateKeyRequest = Schema.Struct({
  Policy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
  KeyUsage: Schema.optionalKey(KeyUsageType),
  CustomerMasterKeySpec: Schema.optionalKey(CustomerMasterKeySpec),
  KeySpec: Schema.optionalKey(KeySpec),
  Origin: Schema.optionalKey(OriginType),
  CustomKeyStoreId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  BypassPolicyLockoutSafetyCheck: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  MultiRegion: Schema.optionalKey(Schema.Boolean),
  XksKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9-_.]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-_.]+$",
        }),
      ),
  ),
});

export type CreateKeyResponse = { readonly KeyMetadata?: KeyMetadata };

export const CreateKeyResponse = Schema.Struct({
  KeyMetadata: Schema.optionalKey(KeyMetadata),
});

export type MalformedPolicyDocumentException = { readonly message?: string };

export const MalformedPolicyDocumentException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TagException = { readonly message?: string };

export const TagException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnsupportedOperationException = { readonly message?: string };

export const UnsupportedOperationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type XksKeyAlreadyInUseException = { readonly message?: string };

export const XksKeyAlreadyInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type XksKeyInvalidConfigurationException = { readonly message?: string };

export const XksKeyInvalidConfigurationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type XksKeyNotFoundException = { readonly message?: string };

export const XksKeyNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DecapsulateRequest = {
  readonly KeyId: string;
  readonly SharedSecretCiphertextBlob: string;
  readonly EncapsulationAlgorithm: EncapsulationAlgorithmSpec;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly DryRun?: boolean;
};

export const DecapsulateRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  SharedSecretCiphertextBlob: Schema.String.annotate({
    contentEncoding: "byte",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(6144).annotate({
        expected: "a string with at most 6144 code points",
      }),
    ),
  EncapsulationAlgorithm: EncapsulationAlgorithmSpec,
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type DecapsulateResponse = {
  readonly KeyId?: string;
  readonly SharedSecret?: string;
  readonly EncapsulationAlgorithm?: EncapsulationAlgorithmSpec;
};

export const DecapsulateResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  SharedSecret: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  EncapsulationAlgorithm: Schema.optionalKey(EncapsulationAlgorithmSpec),
});

export type InvalidCiphertextException = { readonly message?: string };

export const InvalidCiphertextException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidKeyUsageException = { readonly message?: string };

export const InvalidKeyUsageException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KeyUnavailableException = { readonly message?: string };

export const KeyUnavailableException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DecryptRequest = {
  readonly CiphertextBlob?: string;
  readonly EncryptionContext?: EncryptionContextType;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly KeyId?: string;
  readonly EncryptionAlgorithm?: EncryptionAlgorithmSpec;
  readonly Recipient?: RecipientInfo;
  readonly DryRun?: boolean;
  readonly DryRunModifiers?: globalThis.ReadonlyArray<DryRunModifierType>;
};

export const DecryptRequest = Schema.Struct({
  CiphertextBlob: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  EncryptionContext: Schema.optionalKey(EncryptionContextType),
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  EncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
  Recipient: Schema.optionalKey(RecipientInfo),
  DryRun: Schema.optionalKey(Schema.Boolean),
  DryRunModifiers: Schema.optionalKey(Schema.Array(DryRunModifierType)),
});

export type DecryptResponse = {
  readonly KeyId?: string;
  readonly Plaintext?: string;
  readonly EncryptionAlgorithm?: EncryptionAlgorithmSpec;
  readonly CiphertextForRecipient?: string;
  readonly KeyMaterialId?: string;
};

export const DecryptResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Plaintext: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  EncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
  CiphertextForRecipient: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  KeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
});

export type IncorrectKeyException = { readonly message?: string };

export const IncorrectKeyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteAliasRequest = { readonly AliasName: string };

export const DeleteAliasRequest = Schema.Struct({
  AliasName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9:/_-]+$",
      }),
    ),
});

export type DeleteCustomKeyStoreRequest = { readonly CustomKeyStoreId: string };

export const DeleteCustomKeyStoreRequest = Schema.Struct({
  CustomKeyStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type CustomKeyStoreHasCMKsException = { readonly message?: string };

export const CustomKeyStoreHasCMKsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteImportedKeyMaterialRequest = {
  readonly KeyId: string;
  readonly KeyMaterialId?: string;
};

export const DeleteImportedKeyMaterialRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  KeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
});

export type DeleteImportedKeyMaterialResponse = {
  readonly KeyId?: string;
  readonly KeyMaterialId?: string;
};

export const DeleteImportedKeyMaterialResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
});

export type DeriveSharedSecretRequest = {
  readonly KeyId: string;
  readonly KeyAgreementAlgorithm: KeyAgreementAlgorithmSpec;
  readonly PublicKey: string;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly DryRun?: boolean;
  readonly Recipient?: RecipientInfo;
};

export const DeriveSharedSecretRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  KeyAgreementAlgorithm: KeyAgreementAlgorithmSpec,
  PublicKey: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
  Recipient: Schema.optionalKey(RecipientInfo),
});

export type DeriveSharedSecretResponse = {
  readonly KeyId?: string;
  readonly SharedSecret?: string;
  readonly CiphertextForRecipient?: string;
  readonly KeyAgreementAlgorithm?: KeyAgreementAlgorithmSpec;
  readonly KeyOrigin?: OriginType;
};

export const DeriveSharedSecretResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  SharedSecret: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  CiphertextForRecipient: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  KeyAgreementAlgorithm: Schema.optionalKey(KeyAgreementAlgorithmSpec),
  KeyOrigin: Schema.optionalKey(OriginType),
});

export type DescribeCustomKeyStoresRequest = {
  readonly CustomKeyStoreId?: string;
  readonly CustomKeyStoreName?: string;
  readonly Limit?: number;
  readonly Marker?: string;
};

export const DescribeCustomKeyStoresRequest = Schema.Struct({
  CustomKeyStoreId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  CustomKeyStoreName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
});

export type DescribeCustomKeyStoresResponse = {
  readonly CustomKeyStores?: globalThis.ReadonlyArray<CustomKeyStoresListEntry>;
  readonly NextMarker?: string;
  readonly Truncated?: boolean;
};

export const DescribeCustomKeyStoresResponse = Schema.Struct({
  CustomKeyStores: Schema.optionalKey(Schema.Array(CustomKeyStoresListEntry)),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type InvalidMarkerException = { readonly message?: string };

export const InvalidMarkerException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeKeyRequest = {
  readonly KeyId: string;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
};

export const DescribeKeyRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
});

export type DescribeKeyResponse = { readonly KeyMetadata?: KeyMetadata };

export const DescribeKeyResponse = Schema.Struct({
  KeyMetadata: Schema.optionalKey(KeyMetadata),
});

export type DisableKeyRequest = { readonly KeyId: string };

export const DisableKeyRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type DisableKeyRotationRequest = { readonly KeyId: string };

export const DisableKeyRotationRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type DisconnectCustomKeyStoreRequest = {
  readonly CustomKeyStoreId: string;
};

export const DisconnectCustomKeyStoreRequest = Schema.Struct({
  CustomKeyStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type EnableKeyRequest = { readonly KeyId: string };

export const EnableKeyRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type EnableKeyRotationRequest = {
  readonly KeyId: string;
  readonly RotationPeriodInDays?: number;
};

export const EnableKeyRotationRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  RotationPeriodInDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(90).annotate({
          expected: "a value greater than or equal to 90",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2560).annotate({
          expected: "a value less than or equal to 2560",
        }),
      ),
  ),
});

export type EncapsulateRequest = {
  readonly KeyId: string;
  readonly EncapsulationAlgorithm: EncapsulationAlgorithmSpec;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly DryRun?: boolean;
};

export const EncapsulateRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  EncapsulationAlgorithm: EncapsulationAlgorithmSpec,
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type EncapsulateResponse = {
  readonly KeyId?: string;
  readonly SharedSecret?: string;
  readonly SharedSecretCiphertextBlob?: string;
  readonly EncapsulationAlgorithm?: EncapsulationAlgorithmSpec;
};

export const EncapsulateResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  SharedSecret: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  SharedSecretCiphertextBlob: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  EncapsulationAlgorithm: Schema.optionalKey(EncapsulationAlgorithmSpec),
});

export type EncryptRequest = {
  readonly KeyId: string;
  readonly Plaintext: string;
  readonly EncryptionContext?: EncryptionContextType;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly EncryptionAlgorithm?: EncryptionAlgorithmSpec;
  readonly DryRun?: boolean;
};

export const EncryptRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Plaintext: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  EncryptionContext: Schema.optionalKey(EncryptionContextType),
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  EncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type EncryptResponse = {
  readonly CiphertextBlob?: string;
  readonly KeyId?: string;
  readonly EncryptionAlgorithm?: EncryptionAlgorithmSpec;
};

export const EncryptResponse = Schema.Struct({
  CiphertextBlob: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  EncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
});

export type GenerateDataKeyRequest = {
  readonly KeyId: string;
  readonly EncryptionContext?: EncryptionContextType;
  readonly NumberOfBytes?: number;
  readonly KeySpec?: DataKeySpec;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly Recipient?: RecipientInfo;
  readonly DryRun?: boolean;
};

export const GenerateDataKeyRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  EncryptionContext: Schema.optionalKey(EncryptionContextType),
  NumberOfBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
  ),
  KeySpec: Schema.optionalKey(DataKeySpec),
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  Recipient: Schema.optionalKey(RecipientInfo),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type GenerateDataKeyResponse = {
  readonly CiphertextBlob?: string;
  readonly Plaintext?: string;
  readonly KeyId?: string;
  readonly CiphertextForRecipient?: string;
  readonly KeyMaterialId?: string;
};

export const GenerateDataKeyResponse = Schema.Struct({
  CiphertextBlob: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  Plaintext: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  CiphertextForRecipient: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  KeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
});

export type GenerateDataKeyPairRequest = {
  readonly EncryptionContext?: EncryptionContextType;
  readonly KeyId: string;
  readonly KeyPairSpec: DataKeyPairSpec;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly Recipient?: RecipientInfo;
  readonly DryRun?: boolean;
};

export const GenerateDataKeyPairRequest = Schema.Struct({
  EncryptionContext: Schema.optionalKey(EncryptionContextType),
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  KeyPairSpec: DataKeyPairSpec,
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  Recipient: Schema.optionalKey(RecipientInfo),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type GenerateDataKeyPairResponse = {
  readonly PrivateKeyCiphertextBlob?: string;
  readonly PrivateKeyPlaintext?: string;
  readonly PublicKey?: string;
  readonly KeyId?: string;
  readonly KeyPairSpec?: DataKeyPairSpec;
  readonly CiphertextForRecipient?: string;
  readonly KeyMaterialId?: string;
};

export const GenerateDataKeyPairResponse = Schema.Struct({
  PrivateKeyCiphertextBlob: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  PrivateKeyPlaintext: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  PublicKey: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
  ),
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KeyPairSpec: Schema.optionalKey(DataKeyPairSpec),
  CiphertextForRecipient: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  KeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
});

export type GenerateDataKeyPairWithoutPlaintextRequest = {
  readonly EncryptionContext?: EncryptionContextType;
  readonly KeyId: string;
  readonly KeyPairSpec: DataKeyPairSpec;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly DryRun?: boolean;
};

export const GenerateDataKeyPairWithoutPlaintextRequest = Schema.Struct({
  EncryptionContext: Schema.optionalKey(EncryptionContextType),
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  KeyPairSpec: DataKeyPairSpec,
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type GenerateDataKeyPairWithoutPlaintextResponse = {
  readonly PrivateKeyCiphertextBlob?: string;
  readonly PublicKey?: string;
  readonly KeyId?: string;
  readonly KeyPairSpec?: DataKeyPairSpec;
  readonly KeyMaterialId?: string;
};

export const GenerateDataKeyPairWithoutPlaintextResponse = Schema.Struct({
  PrivateKeyCiphertextBlob: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  PublicKey: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
  ),
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KeyPairSpec: Schema.optionalKey(DataKeyPairSpec),
  KeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
});

export type GenerateDataKeyWithoutPlaintextRequest = {
  readonly KeyId: string;
  readonly EncryptionContext?: EncryptionContextType;
  readonly KeySpec?: DataKeySpec;
  readonly NumberOfBytes?: number;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly DryRun?: boolean;
};

export const GenerateDataKeyWithoutPlaintextRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  EncryptionContext: Schema.optionalKey(EncryptionContextType),
  KeySpec: Schema.optionalKey(DataKeySpec),
  NumberOfBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
  ),
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type GenerateDataKeyWithoutPlaintextResponse = {
  readonly CiphertextBlob?: string;
  readonly KeyId?: string;
  readonly KeyMaterialId?: string;
};

export const GenerateDataKeyWithoutPlaintextResponse = Schema.Struct({
  CiphertextBlob: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
});

export type GenerateMacRequest = {
  readonly Message: string;
  readonly KeyId: string;
  readonly MacAlgorithm: MacAlgorithmSpec;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly DryRun?: boolean;
};

export const GenerateMacRequest = Schema.Struct({
  Message: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  MacAlgorithm: MacAlgorithmSpec,
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type GenerateMacResponse = {
  readonly Mac?: string;
  readonly MacAlgorithm?: MacAlgorithmSpec;
  readonly KeyId?: string;
};

export const GenerateMacResponse = Schema.Struct({
  Mac: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  MacAlgorithm: Schema.optionalKey(MacAlgorithmSpec),
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type GenerateRandomRequest = {
  readonly NumberOfBytes?: number;
  readonly CustomKeyStoreId?: string;
  readonly Recipient?: RecipientInfo;
};

export const GenerateRandomRequest = Schema.Struct({
  NumberOfBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
  ),
  CustomKeyStoreId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Recipient: Schema.optionalKey(RecipientInfo),
});

export type GenerateRandomResponse = {
  readonly Plaintext?: string;
  readonly CiphertextForRecipient?: string;
};

export const GenerateRandomResponse = Schema.Struct({
  Plaintext: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  CiphertextForRecipient: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
});

export type GetKeyLastUsageRequest = { readonly KeyId: string };

export const GetKeyLastUsageRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type GetKeyLastUsageResponse = {
  readonly KeyId?: string;
  readonly KeyLastUsage?: KeyLastUsageData;
  readonly TrackingStartDate?: number;
  readonly KeyCreationDate?: number;
};

export const GetKeyLastUsageResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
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
});

export type GetKeyPolicyRequest = {
  readonly KeyId: string;
  readonly PolicyName?: string;
};

export const GetKeyPolicyRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  PolicyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
  ),
});

export type GetKeyPolicyResponse = {
  readonly Policy?: string;
  readonly PolicyName?: string;
};

export const GetKeyPolicyResponse = Schema.Struct({
  Policy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  ),
  PolicyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
  ),
});

export type GetKeyRotationStatusRequest = { readonly KeyId: string };

export const GetKeyRotationStatusRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type GetKeyRotationStatusResponse = {
  readonly KeyRotationEnabled?: boolean;
  readonly KeyId?: string;
  readonly RotationPeriodInDays?: number;
  readonly NextRotationDate?: number;
  readonly OnDemandRotationStartDate?: number;
};

export const GetKeyRotationStatusResponse = Schema.Struct({
  KeyRotationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RotationPeriodInDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(90).annotate({
          expected: "a value greater than or equal to 90",
        }),
      )
      .check(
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
});

export type GetParametersForImportRequest = {
  readonly KeyId: string;
  readonly WrappingAlgorithm: AlgorithmSpec;
  readonly WrappingKeySpec: WrappingKeySpec;
};

export const GetParametersForImportRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  WrappingAlgorithm: AlgorithmSpec,
  WrappingKeySpec: WrappingKeySpec,
});

export type GetParametersForImportResponse = {
  readonly KeyId?: string;
  readonly ImportToken?: string;
  readonly PublicKey?: string;
  readonly ParametersValidTo?: number;
};

export const GetParametersForImportResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  ImportToken: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  PublicKey: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  ParametersValidTo: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type GetPublicKeyRequest = {
  readonly KeyId: string;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
};

export const GetPublicKeyRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
});

export type GetPublicKeyResponse = {
  readonly KeyId?: string;
  readonly PublicKey?: string;
  readonly CustomerMasterKeySpec?: CustomerMasterKeySpec;
  readonly KeySpec?: KeySpec;
  readonly KeyUsage?: KeyUsageType;
  readonly EncryptionAlgorithms?: globalThis.ReadonlyArray<EncryptionAlgorithmSpec>;
  readonly SigningAlgorithms?: globalThis.ReadonlyArray<SigningAlgorithmSpec>;
  readonly KeyAgreementAlgorithms?: globalThis.ReadonlyArray<KeyAgreementAlgorithmSpec>;
  readonly EncapsulationAlgorithms?: globalThis.ReadonlyArray<EncapsulationAlgorithmSpec>;
};

export const GetPublicKeyResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  PublicKey: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
  ),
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
});

export type ImportKeyMaterialRequest = {
  readonly KeyId: string;
  readonly ImportToken: string;
  readonly EncryptedKeyMaterial: string;
  readonly ValidTo?: number;
  readonly ExpirationModel?: ExpirationModelType;
  readonly ImportType?: ImportType;
  readonly KeyMaterialDescription?: string;
  readonly KeyMaterialId?: string;
};

export const ImportKeyMaterialRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  ImportToken: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(6144).annotate({
        expected: "a string with at most 6144 code points",
      }),
    ),
  EncryptedKeyMaterial: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(6144).annotate({
        expected: "a string with at most 6144 code points",
      }),
    ),
  ValidTo: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExpirationModel: Schema.optionalKey(ExpirationModelType),
  ImportType: Schema.optionalKey(ImportType),
  KeyMaterialDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:/_\\s.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:/_\\s.-]+$",
        }),
      ),
  ),
  KeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
});

export type ImportKeyMaterialResponse = {
  readonly KeyId?: string;
  readonly KeyMaterialId?: string;
};

export const ImportKeyMaterialResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
});

export type ExpiredImportTokenException = { readonly message?: string };

export const ExpiredImportTokenException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IncorrectKeyMaterialException = { readonly message?: string };

export const IncorrectKeyMaterialException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidImportTokenException = { readonly message?: string };

export const InvalidImportTokenException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListAliasesRequest = {
  readonly KeyId?: string;
  readonly Limit?: number;
  readonly Marker?: string;
};

export const ListAliasesRequest = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
});

export type ListAliasesResponse = {
  readonly Aliases?: globalThis.ReadonlyArray<AliasListEntry>;
  readonly NextMarker?: string;
  readonly Truncated?: boolean;
};

export const ListAliasesResponse = Schema.Struct({
  Aliases: Schema.optionalKey(Schema.Array(AliasListEntry)),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type ListGrantsRequest = {
  readonly Limit?: number;
  readonly Marker?: string;
  readonly KeyId: string;
  readonly GrantId?: string;
  readonly GranteePrincipal?: string;
  readonly GranteeServicePrincipal?: string;
};

export const ListGrantsRequest = Schema.Struct({
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  GrantId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  GranteePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=,.@:/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=,.@:/-]+$",
        }),
      ),
  ),
  GranteeServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
        }),
      ),
  ),
});

export type ListGrantsResponse = {
  readonly Grants?: globalThis.ReadonlyArray<GrantListEntry>;
  readonly NextMarker?: string;
  readonly Truncated?: boolean;
};

export const ListGrantsResponse = Schema.Struct({
  Grants: Schema.optionalKey(Schema.Array(GrantListEntry)),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type InvalidGrantIdException = { readonly message?: string };

export const InvalidGrantIdException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListKeyPoliciesRequest = {
  readonly KeyId: string;
  readonly Limit?: number;
  readonly Marker?: string;
};

export const ListKeyPoliciesRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
});

export type ListKeyPoliciesResponse = {
  readonly PolicyNames?: globalThis.ReadonlyArray<string>;
  readonly NextMarker?: string;
  readonly Truncated?: boolean;
};

export const ListKeyPoliciesResponse = Schema.Struct({
  PolicyNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]+$",
          }),
        ),
    ),
  ),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type ListKeyRotationsRequest = {
  readonly KeyId: string;
  readonly IncludeKeyMaterial?: IncludeKeyMaterial;
  readonly Limit?: number;
  readonly Marker?: string;
};

export const ListKeyRotationsRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  IncludeKeyMaterial: Schema.optionalKey(IncludeKeyMaterial),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
});

export type ListKeyRotationsResponse = {
  readonly Rotations?: globalThis.ReadonlyArray<RotationsListEntry>;
  readonly NextMarker?: string;
  readonly Truncated?: boolean;
};

export const ListKeyRotationsResponse = Schema.Struct({
  Rotations: Schema.optionalKey(Schema.Array(RotationsListEntry)),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type ListKeysRequest = {
  readonly Limit?: number;
  readonly Marker?: string;
};

export const ListKeysRequest = Schema.Struct({
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
});

export type ListKeysResponse = {
  readonly Keys?: globalThis.ReadonlyArray<KeyListEntry>;
  readonly NextMarker?: string;
  readonly Truncated?: boolean;
};

export const ListKeysResponse = Schema.Struct({
  Keys: Schema.optionalKey(Schema.Array(KeyListEntry)),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type ListResourceTagsRequest = {
  readonly KeyId: string;
  readonly Limit?: number;
  readonly Marker?: string;
};

export const ListResourceTagsRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
});

export type ListResourceTagsResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly NextMarker?: string;
  readonly Truncated?: boolean;
};

export const ListResourceTagsResponse = Schema.Struct({
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type ListRetirableGrantsRequest = {
  readonly Limit?: number;
  readonly Marker?: string;
  readonly RetiringPrincipal?: string;
  readonly RetiringServicePrincipal?: string;
};

export const ListRetirableGrantsRequest = Schema.Struct({
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  Marker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  RetiringPrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=,.@:/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=,.@:/-]+$",
        }),
      ),
  ),
  RetiringServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([A-Za-z0-9\\-]+)\\.([A-Za-z0-9\\-]+)(\\.[A-Za-z0-9\\-]+)+$",
        }),
      ),
  ),
});

export type PutKeyPolicyRequest = {
  readonly KeyId: string;
  readonly PolicyName?: string;
  readonly Policy: string;
  readonly BypassPolicyLockoutSafetyCheck?: boolean;
};

export const PutKeyPolicyRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  PolicyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
  ),
  Policy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
  BypassPolicyLockoutSafetyCheck: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type ReEncryptRequest = {
  readonly CiphertextBlob?: string;
  readonly SourceEncryptionContext?: EncryptionContextType;
  readonly SourceKeyId?: string;
  readonly DestinationKeyId: string;
  readonly DestinationEncryptionContext?: EncryptionContextType;
  readonly SourceEncryptionAlgorithm?: EncryptionAlgorithmSpec;
  readonly DestinationEncryptionAlgorithm?: EncryptionAlgorithmSpec;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly DryRun?: boolean;
  readonly DryRunModifiers?: globalThis.ReadonlyArray<DryRunModifierType>;
};

export const ReEncryptRequest = Schema.Struct({
  CiphertextBlob: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  SourceEncryptionContext: Schema.optionalKey(EncryptionContextType),
  SourceKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  DestinationKeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  DestinationEncryptionContext: Schema.optionalKey(EncryptionContextType),
  SourceEncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
  DestinationEncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
  DryRunModifiers: Schema.optionalKey(Schema.Array(DryRunModifierType)),
});

export type ReEncryptResponse = {
  readonly CiphertextBlob?: string;
  readonly SourceKeyId?: string;
  readonly KeyId?: string;
  readonly SourceEncryptionAlgorithm?: EncryptionAlgorithmSpec;
  readonly DestinationEncryptionAlgorithm?: EncryptionAlgorithmSpec;
  readonly SourceKeyMaterialId?: string;
  readonly DestinationKeyMaterialId?: string;
};

export const ReEncryptResponse = Schema.Struct({
  CiphertextBlob: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  SourceKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  SourceEncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
  DestinationEncryptionAlgorithm: Schema.optionalKey(EncryptionAlgorithmSpec),
  SourceKeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
  DestinationKeyMaterialId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]+$",
        }),
      ),
  ),
});

export type ReplicateKeyRequest = {
  readonly KeyId: string;
  readonly ReplicaRegion: string;
  readonly Policy?: string;
  readonly BypassPolicyLockoutSafetyCheck?: boolean;
  readonly Description?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ReplicateKeyRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  ReplicaRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([a-z]+-){2,3}\\d+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d+$",
      }),
    ),
  Policy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  ),
  BypassPolicyLockoutSafetyCheck: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type ReplicateKeyResponse = {
  readonly ReplicaKeyMetadata?: KeyMetadata;
  readonly ReplicaPolicy?: string;
  readonly ReplicaTags?: globalThis.ReadonlyArray<Tag>;
};

export const ReplicateKeyResponse = Schema.Struct({
  ReplicaKeyMetadata: Schema.optionalKey(KeyMetadata),
  ReplicaPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  ),
  ReplicaTags: Schema.optionalKey(Schema.Array(Tag)),
});

export type RetireGrantRequest = {
  readonly GrantToken?: string;
  readonly KeyId?: string;
  readonly GrantId?: string;
  readonly DryRun?: boolean;
};

export const RetireGrantRequest = Schema.Struct({
  GrantToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  GrantId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type RevokeGrantRequest = {
  readonly KeyId: string;
  readonly GrantId: string;
  readonly DryRun?: boolean;
};

export const RevokeGrantRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  GrantId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type RotateKeyOnDemandRequest = { readonly KeyId: string };

export const RotateKeyOnDemandRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type RotateKeyOnDemandResponse = { readonly KeyId?: string };

export const RotateKeyOnDemandResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ConflictException = { readonly message?: string };

export const ConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ScheduleKeyDeletionRequest = {
  readonly KeyId: string;
  readonly PendingWindowInDays?: number;
};

export const ScheduleKeyDeletionRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  PendingWindowInDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
  ),
});

export type ScheduleKeyDeletionResponse = {
  readonly KeyId?: string;
  readonly DeletionDate?: number;
  readonly KeyState?: KeyState;
  readonly PendingWindowInDays?: number;
};

export const ScheduleKeyDeletionResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  DeletionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  KeyState: Schema.optionalKey(KeyState),
  PendingWindowInDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
  ),
});

export type SignRequest = {
  readonly KeyId: string;
  readonly Message: string;
  readonly MessageType?: MessageType;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly SigningAlgorithm: SigningAlgorithmSpec;
  readonly DryRun?: boolean;
};

export const SignRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Message: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  MessageType: Schema.optionalKey(MessageType),
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  SigningAlgorithm: SigningAlgorithmSpec,
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type SignResponse = {
  readonly KeyId?: string;
  readonly Signature?: string;
  readonly SigningAlgorithm?: SigningAlgorithmSpec;
};

export const SignResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Signature: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(6144).annotate({
          expected: "a string with at most 6144 code points",
        }),
      ),
  ),
  SigningAlgorithm: Schema.optionalKey(SigningAlgorithmSpec),
});

export type TagResourceRequest = {
  readonly KeyId: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Tags: Schema.Array(Tag),
});

export type UntagResourceRequest = {
  readonly KeyId: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type UpdateAliasRequest = {
  readonly AliasName: string;
  readonly TargetKeyId: string;
};

export const UpdateAliasRequest = Schema.Struct({
  AliasName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9:/_-]+$",
      }),
    ),
  TargetKeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type UpdateCustomKeyStoreRequest = {
  readonly CustomKeyStoreId: string;
  readonly NewCustomKeyStoreName?: string;
  readonly KeyStorePassword?: string;
  readonly CloudHsmClusterId?: string;
  readonly XksProxyUriEndpoint?: string;
  readonly XksProxyUriPath?: string;
  readonly XksProxyVpcEndpointServiceName?: string;
  readonly XksProxyVpcEndpointServiceOwner?: string;
  readonly XksProxyAuthenticationCredential?: XksProxyAuthenticationCredentialType;
  readonly XksProxyConnectivity?: XksProxyConnectivityType;
};

export const UpdateCustomKeyStoreRequest = Schema.Struct({
  CustomKeyStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  NewCustomKeyStoreName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  KeyStorePassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(7).annotate({
          expected: "a string with at least 7 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
  ),
  CloudHsmClusterId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(19).annotate({
        expected: "a string with at least 19 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(24).annotate({
          expected: "a string with at most 24 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^cluster-[2-7a-zA-Z]{11,16}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^cluster-[2-7a-zA-Z]{11,16}$",
        }),
      ),
  ),
  XksProxyUriEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^https:\\/\\/[a-zA-Z0-9.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^https:\\/\\/[a-zA-Z0-9.-]+$",
        }),
      ),
  ),
  XksProxyUriPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\/[a-zA-Z0-9\\/_-]+\\/kms\\/xks\\/v\\d{1,2})$|^(\\/kms\\/xks\\/v\\d{1,2})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\/[a-zA-Z0-9\\/_-]+\\/kms\\/xks\\/v\\d{1,2})$|^(\\/kms\\/xks\\/v\\d{1,2})$",
        }),
      ),
  ),
  XksProxyVpcEndpointServiceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(com|eu)\\.amazonaws\\.vpce\\.([a-z]+-){2,3}\\d+\\.vpce-svc-[0-9a-z]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(com|eu)\\.amazonaws\\.vpce\\.([a-z]+-){2,3}\\d+\\.vpce-svc-[0-9a-z]+$",
        }),
      ),
  ),
  XksProxyVpcEndpointServiceOwner: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
  ),
  XksProxyAuthenticationCredential: Schema.optionalKey(
    XksProxyAuthenticationCredentialType,
  ),
  XksProxyConnectivity: Schema.optionalKey(XksProxyConnectivityType),
});

export type CloudHsmClusterNotRelatedException = { readonly message?: string };

export const CloudHsmClusterNotRelatedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UpdateKeyDescriptionRequest = {
  readonly KeyId: string;
  readonly Description: string;
};

export const UpdateKeyDescriptionRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Description: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(8192).annotate({
      expected: "a string with at most 8192 code points",
    }),
  ),
});

export type UpdatePrimaryRegionRequest = {
  readonly KeyId: string;
  readonly PrimaryRegion: string;
};

export const UpdatePrimaryRegionRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  PrimaryRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([a-z]+-){2,3}\\d+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d+$",
      }),
    ),
});

export type VerifyRequest = {
  readonly KeyId: string;
  readonly Message: string;
  readonly MessageType?: MessageType;
  readonly Signature: string;
  readonly SigningAlgorithm: SigningAlgorithmSpec;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly DryRun?: boolean;
};

export const VerifyRequest = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Message: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  MessageType: Schema.optionalKey(MessageType),
  Signature: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(6144).annotate({
        expected: "a string with at most 6144 code points",
      }),
    ),
  SigningAlgorithm: SigningAlgorithmSpec,
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type VerifyResponse = {
  readonly KeyId?: string;
  readonly SignatureValid?: boolean;
  readonly SigningAlgorithm?: SigningAlgorithmSpec;
};

export const VerifyResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  SignatureValid: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  SigningAlgorithm: Schema.optionalKey(SigningAlgorithmSpec),
});

export type KMSInvalidSignatureException = { readonly message?: string };

export const KMSInvalidSignatureException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type VerifyMacRequest = {
  readonly Message: string;
  readonly KeyId: string;
  readonly MacAlgorithm: MacAlgorithmSpec;
  readonly Mac: string;
  readonly GrantTokens?: globalThis.ReadonlyArray<string>;
  readonly DryRun?: boolean;
};

export const VerifyMacRequest = Schema.Struct({
  Message: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  MacAlgorithm: MacAlgorithmSpec,
  Mac: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(6144).annotate({
        expected: "a string with at most 6144 code points",
      }),
    ),
  GrantTokens: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type VerifyMacResponse = {
  readonly KeyId?: string;
  readonly MacValid?: boolean;
  readonly MacAlgorithm?: MacAlgorithmSpec;
};

export const VerifyMacResponse = Schema.Struct({
  KeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  MacValid: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  MacAlgorithm: Schema.optionalKey(MacAlgorithmSpec),
});

export type KMSInvalidMacException = { readonly message?: string };

export const KMSInvalidMacException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});
