// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z]{2}-[a-z]{1,16}-[0-9]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:payment-cryptography:[a-z]{2}-[a-z]{1,16}-[0-9]+:[0-9]{12}:(key\\/[0-9a-zA-Z]{16,64}|alias\\/[a-zA-Z0-9/_-]+)$|^alias\\/[a-zA-Z0-9/_-]+$",
    "u",
  ),
);

const DeriveKeyUsage = Schema.Literals([
  "TR31_B0_BASE_DERIVATION_KEY",
  "TR31_C0_CARD_VERIFICATION_KEY",
  "TR31_D0_SYMMETRIC_DATA_ENCRYPTION_KEY",
  "TR31_E0_EMV_MKEY_APP_CRYPTOGRAMS",
  "TR31_E1_EMV_MKEY_CONFIDENTIALITY",
  "TR31_E2_EMV_MKEY_INTEGRITY",
  "TR31_E4_EMV_MKEY_DYNAMIC_NUMBERS",
  "TR31_E5_EMV_MKEY_CARD_PERSONALIZATION",
  "TR31_E6_EMV_MKEY_OTHER",
  "TR31_K0_KEY_ENCRYPTION_KEY",
  "TR31_K1_KEY_BLOCK_PROTECTION_KEY",
  "TR31_M3_ISO_9797_3_MAC_KEY",
  "TR31_M1_ISO_9797_1_MAC_KEY",
  "TR31_M6_ISO_9797_5_CMAC_KEY",
  "TR31_M7_HMAC_KEY",
  "TR31_P0_PIN_ENCRYPTION_KEY",
  "TR31_P1_PIN_GENERATION_KEY",
  "TR31_V1_IBM3624_PIN_VERIFICATION_KEY",
  "TR31_V2_VISA_PIN_VERIFICATION_KEY",
]).annotate({ identifier: "DeriveKeyUsage" });

const KeyUsage = Schema.Literals([
  "TR31_B0_BASE_DERIVATION_KEY",
  "TR31_C0_CARD_VERIFICATION_KEY",
  "TR31_D0_SYMMETRIC_DATA_ENCRYPTION_KEY",
  "TR31_D1_ASYMMETRIC_KEY_FOR_DATA_ENCRYPTION",
  "TR31_E0_EMV_MKEY_APP_CRYPTOGRAMS",
  "TR31_E1_EMV_MKEY_CONFIDENTIALITY",
  "TR31_E2_EMV_MKEY_INTEGRITY",
  "TR31_E4_EMV_MKEY_DYNAMIC_NUMBERS",
  "TR31_E5_EMV_MKEY_CARD_PERSONALIZATION",
  "TR31_E6_EMV_MKEY_OTHER",
  "TR31_K0_KEY_ENCRYPTION_KEY",
  "TR31_K1_KEY_BLOCK_PROTECTION_KEY",
  "TR31_K3_ASYMMETRIC_KEY_FOR_KEY_AGREEMENT",
  "TR31_M0_ISO_16609_MAC_KEY",
  "TR31_M3_ISO_9797_3_MAC_KEY",
  "TR31_M1_ISO_9797_1_MAC_KEY",
  "TR31_M6_ISO_9797_5_CMAC_KEY",
  "TR31_M7_HMAC_KEY",
  "TR31_P0_PIN_ENCRYPTION_KEY",
  "TR31_P1_PIN_GENERATION_KEY",
  "TR31_S0_ASYMMETRIC_KEY_FOR_DIGITAL_SIGNATURE",
  "TR31_V1_IBM3624_PIN_VERIFICATION_KEY",
  "TR31_V2_VISA_PIN_VERIFICATION_KEY",
  "TR31_K2_TR34_ASYMMETRIC_KEY",
]).annotate({ identifier: "KeyUsage" });

const KeyClass = Schema.Literals([
  "SYMMETRIC_KEY",
  "ASYMMETRIC_KEY_PAIR",
  "PRIVATE_KEY",
  "PUBLIC_KEY",
]).annotate({ identifier: "KeyClass" });

const KeyAlgorithm = Schema.Literals([
  "TDES_2KEY",
  "TDES_3KEY",
  "AES_128",
  "AES_192",
  "AES_256",
  "HMAC_SHA256",
  "HMAC_SHA384",
  "HMAC_SHA512",
  "HMAC_SHA224",
  "RSA_2048",
  "RSA_3072",
  "RSA_4096",
  "ECC_NIST_P256",
  "ECC_NIST_P384",
  "ECC_NIST_P521",
]).annotate({ identifier: "KeyAlgorithm" });

const KeyModesOfUse = Schema.Struct({
  Encrypt: Schema.optionalKey(Schema.Boolean),
  Decrypt: Schema.optionalKey(Schema.Boolean),
  Wrap: Schema.optionalKey(Schema.Boolean),
  Unwrap: Schema.optionalKey(Schema.Boolean),
  Generate: Schema.optionalKey(Schema.Boolean),
  Sign: Schema.optionalKey(Schema.Boolean),
  Verify: Schema.optionalKey(Schema.Boolean),
  DeriveKey: Schema.optionalKey(Schema.Boolean),
  NoRestrictions: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "KeyModesOfUse" });

const KeyAttributes = Schema.Struct({
  KeyUsage: KeyUsage,
  KeyClass: KeyClass,
  KeyAlgorithm: KeyAlgorithm,
  KeyModesOfUse: KeyModesOfUse,
}).annotate({ identifier: "KeyAttributes" });

const KeyCheckValueAlgorithm = Schema.Literals([
  "CMAC",
  "ANSI_X9_24",
  "HMAC",
  "SHA_1",
]).annotate({ identifier: "KeyCheckValueAlgorithm" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DeriveKeyUsage: Schema.optionalKey(DeriveKeyUsage),
  Enabled: Schema.optionalKey(Schema.Boolean),
  Exportable: Schema.Boolean,
  KeyAttributes: KeyAttributes,
  KeyCheckValueAlgorithm: Schema.optionalKey(KeyCheckValueAlgorithm),
  Policy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The resource-based policy attached to the key, in JSON format.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(20480),
      resourcePattern_1,
    ),
  ),
  ReplicationRegions: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_2)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

const KeyOrigin = Schema.Literals([
  "EXTERNAL",
  "AWS_PAYMENT_CRYPTOGRAPHY",
]).annotate({
  description: "Defines the source of a key",
  identifier: "KeyOrigin",
});

const KeyState = Schema.Literals([
  "CREATE_IN_PROGRESS",
  "CREATE_COMPLETE",
  "DELETE_PENDING",
  "DELETE_COMPLETE",
]).annotate({
  description: "Defines the state of a key",
  identifier: "KeyState",
});

const KeyReplicationState = Schema.Literals([
  "IN_PROGRESS",
  "DELETE_IN_PROGRESS",
  "FAILED",
  "SYNCHRONIZED",
]).annotate({
  description: "Defines the replication state of a key",
  identifier: "KeyReplicationState",
});

const ReplicationStatusType = Schema.Struct({
  Status: KeyReplicationState,
  StatusMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ReplicationStatusType" });

const ReplicationStatus = Schema.Record(
  Schema.String.check(resourcePattern_2),
  ReplicationStatusType,
).annotate({ identifier: "ReplicationStatus" });

export type AWSKeyProps = typeof AWSKeyPropsSchema.Type;

export const AWSKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "paymentcryptography",
  resource: "key",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/KeyIdentifier"],
});

export const AWSKeyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSKeyResourceSchema,
);

export type AWSKeyOutputs = typeof AWSKeyOutputsSchema.Type;

export const AWSKeyOutputsSchema = Schema.Struct({
  KeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7),
      Schema.isMaxCodePoints(322),
      resourcePattern_3,
    ),
  ),
  KeyOrigin: Schema.optionalKey(KeyOrigin),
  KeyState: Schema.optionalKey(KeyState),
  ReplicationStatus: Schema.optionalKey(ReplicationStatus),
});

export type AWSKeyRequest = typeof AWSKeyRequestSchema.Type;

export const AWSKeyRequestSchema = ResourceInputProperties;

/**
 * The AWSKeyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("paymentcryptography"),
  resource: Schema.tag("key"),
});

/**
 * The AWSKeyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSKeyResource<Props = AWSKeyProps> extends ResourceDeclaration<
  typeof AWSKeyResourceTypeSchema.Type,
  Props
> {
  /**
   * The KeyIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyIdentifier() {
    return this.readOutput(
      "KeyIdentifier",
      Schema.requiredKey(AWSKeyOutputsSchema.fields.KeyIdentifier),
    );
  }
  /**
   * The KeyOrigin getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyOrigin() {
    return this.readOutput(
      "KeyOrigin",
      Schema.requiredKey(AWSKeyOutputsSchema.fields.KeyOrigin),
    );
  }
  /**
   * The KeyState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyState() {
    return this.readOutput(
      "KeyState",
      Schema.requiredKey(AWSKeyOutputsSchema.fields.KeyState),
    );
  }
  /**
   * The ReplicationStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReplicationStatus() {
    return this.readOutput(
      "ReplicationStatus",
      Schema.requiredKey(AWSKeyOutputsSchema.fields.ReplicationStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSKeyOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSKeyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSKeyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSKeyDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSKeyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSKeyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSKeyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSKeyResource(fields);
}

/**
 * The AWSKey function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSKey = Effect.fn("AWSKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSKeyPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSKeyResourceTypeSchema, {
    propsSchema: AWSKeyPropsSchema,
    requestSchema: AWSKeyRequestSchema,
    outputsSchema: AWSKeyOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSKeyResource = createAWSKeyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
