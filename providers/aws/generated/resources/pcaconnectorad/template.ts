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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-2])\\.([0-9]|([0-3][0-9]))(\\.([0-9]+)){0,126}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!^\\s+$)((?![\\x5c'\\x2b,;<=>#\\x22])([\\x20-\\x7E]))+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w-]+:pca-connector-ad:[\\w-]+:[0-9]+:connector\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w-]+:pca-connector-ad:[\\w-]+:[0-9]+:connector\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\\/template\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
    "u",
  ),
);

const ValidityPeriodType = Schema.Literals([
  "HOURS",
  "DAYS",
  "WEEKS",
  "MONTHS",
  "YEARS",
]).annotate({ identifier: "ValidityPeriodType" });

const ValidityPeriod = Schema.Struct({
  PeriodType: ValidityPeriodType,
  Period: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(8766000),
  ),
}).annotate({ identifier: "ValidityPeriod" });

const CertificateValidity = Schema.Struct({
  ValidityPeriod: ValidityPeriod,
  RenewalPeriod: ValidityPeriod,
}).annotate({ identifier: "CertificateValidity" });

const KeySpec = Schema.Literals(["KEY_EXCHANGE", "SIGNATURE"]).annotate({
  identifier: "KeySpec",
});

const PrivateKeyAttributesV2 = Schema.Struct({
  MinimalKeyLength: Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  KeySpec: KeySpec,
  CryptoProviders: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  ),
}).annotate({ identifier: "PrivateKeyAttributesV2" });

const ClientCompatibilityV2 = Schema.Literals([
  "WINDOWS_SERVER_2003",
  "WINDOWS_SERVER_2008",
  "WINDOWS_SERVER_2008_R2",
  "WINDOWS_SERVER_2012",
  "WINDOWS_SERVER_2012_R2",
  "WINDOWS_SERVER_2016",
]).annotate({ identifier: "ClientCompatibilityV2" });

const PrivateKeyFlagsV2 = Schema.Struct({
  ExportableKey: Schema.optionalKey(Schema.Boolean),
  StrongKeyProtectionRequired: Schema.optionalKey(Schema.Boolean),
  ClientVersion: ClientCompatibilityV2,
}).annotate({ identifier: "PrivateKeyFlagsV2" });

const EnrollmentFlagsV2 = Schema.Struct({
  IncludeSymmetricAlgorithms: Schema.optionalKey(Schema.Boolean),
  UserInteractionRequired: Schema.optionalKey(Schema.Boolean),
  RemoveInvalidCertificateFromPersonalStore: Schema.optionalKey(Schema.Boolean),
  NoSecurityExtension: Schema.optionalKey(Schema.Boolean),
  EnableKeyReuseOnNtTokenKeysetStorageFull: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EnrollmentFlagsV2" });

const SubjectNameFlagsV2 = Schema.Struct({
  SanRequireDomainDns: Schema.optionalKey(Schema.Boolean),
  SanRequireSpn: Schema.optionalKey(Schema.Boolean),
  SanRequireDirectoryGuid: Schema.optionalKey(Schema.Boolean),
  SanRequireUpn: Schema.optionalKey(Schema.Boolean),
  SanRequireEmail: Schema.optionalKey(Schema.Boolean),
  SanRequireDns: Schema.optionalKey(Schema.Boolean),
  RequireDnsAsCn: Schema.optionalKey(Schema.Boolean),
  RequireEmail: Schema.optionalKey(Schema.Boolean),
  RequireCommonName: Schema.optionalKey(Schema.Boolean),
  RequireDirectoryPath: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SubjectNameFlagsV2" });

const GeneralFlagsV2 = Schema.Struct({
  AutoEnrollment: Schema.optionalKey(Schema.Boolean),
  MachineType: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "GeneralFlagsV2" });

const KeyUsageFlags = Schema.Struct({
  DigitalSignature: Schema.optionalKey(Schema.Boolean),
  NonRepudiation: Schema.optionalKey(Schema.Boolean),
  KeyEncipherment: Schema.optionalKey(Schema.Boolean),
  DataEncipherment: Schema.optionalKey(Schema.Boolean),
  KeyAgreement: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "KeyUsageFlags" });

const KeyUsage = Schema.Struct({
  Critical: Schema.optionalKey(Schema.Boolean),
  UsageFlags: KeyUsageFlags,
}).annotate({ identifier: "KeyUsage" });

const ApplicationPolicyType = Schema.Literals([
  "ALL_APPLICATION_POLICIES",
  "ANY_PURPOSE",
  "ATTESTATION_IDENTITY_KEY_CERTIFICATE",
  "CERTIFICATE_REQUEST_AGENT",
  "CLIENT_AUTHENTICATION",
  "CODE_SIGNING",
  "CTL_USAGE",
  "DIGITAL_RIGHTS",
  "DIRECTORY_SERVICE_EMAIL_REPLICATION",
  "DISALLOWED_LIST",
  "DNS_SERVER_TRUST",
  "DOCUMENT_ENCRYPTION",
  "DOCUMENT_SIGNING",
  "DYNAMIC_CODE_GENERATOR",
  "EARLY_LAUNCH_ANTIMALWARE_DRIVER",
  "EMBEDDED_WINDOWS_SYSTEM_COMPONENT_VERIFICATION",
  "ENCLAVE",
  "ENCRYPTING_FILE_SYSTEM",
  "ENDORSEMENT_KEY_CERTIFICATE",
  "FILE_RECOVERY",
  "HAL_EXTENSION",
  "IP_SECURITY_END_SYSTEM",
  "IP_SECURITY_IKE_INTERMEDIATE",
  "IP_SECURITY_TUNNEL_TERMINATION",
  "IP_SECURITY_USER",
  "ISOLATED_USER_MODE",
  "KDC_AUTHENTICATION",
  "KERNEL_MODE_CODE_SIGNING",
  "KEY_PACK_LICENSES",
  "KEY_RECOVERY",
  "KEY_RECOVERY_AGENT",
  "LICENSE_SERVER_VERIFICATION",
  "LIFETIME_SIGNING",
  "MICROSOFT_PUBLISHER",
  "MICROSOFT_TIME_STAMPING",
  "MICROSOFT_TRUST_LIST_SIGNING",
  "OCSP_SIGNING",
  "OEM_WINDOWS_SYSTEM_COMPONENT_VERIFICATION",
  "PLATFORM_CERTIFICATE",
  "PREVIEW_BUILD_SIGNING",
  "PRIVATE_KEY_ARCHIVAL",
  "PROTECTED_PROCESS_LIGHT_VERIFICATION",
  "PROTECTED_PROCESS_VERIFICATION",
  "QUALIFIED_SUBORDINATION",
  "REVOKED_LIST_SIGNER",
  "ROOT_PROGRAM_AUTO_UPDATE_CA_REVOCATION",
  "ROOT_PROGRAM_AUTO_UPDATE_END_REVOCATION",
  "ROOT_PROGRAM_NO_OSCP_FAILOVER_TO_CRL",
  "ROOT_LIST_SIGNER",
  "SECURE_EMAIL",
  "SERVER_AUTHENTICATION",
  "SMART_CARD_LOGIN",
  "SPC_ENCRYPTED_DIGEST_RETRY_COUNT",
  "SPC_RELAXED_PE_MARKER_CHECK",
  "TIME_STAMPING",
  "WINDOWS_HARDWARE_DRIVER_ATTESTED_VERIFICATION",
  "WINDOWS_HARDWARE_DRIVER_EXTENDED_VERIFICATION",
  "WINDOWS_HARDWARE_DRIVER_VERIFICATION",
  "WINDOWS_HELLO_RECOVERY_KEY_ENCRYPTION",
  "WINDOWS_KITS_COMPONENT",
  "WINDOWS_RT_VERIFICATION",
  "WINDOWS_SOFTWARE_EXTENSION_VERIFICATION",
  "WINDOWS_STORE",
  "WINDOWS_SYSTEM_COMPONENT_VERIFICATION",
  "WINDOWS_TCB_COMPONENT",
  "WINDOWS_THIRD_PARTY_APPLICATION_COMPONENT",
  "WINDOWS_UPDATE",
]).annotate({ identifier: "ApplicationPolicyType" });

const ApplicationPolicy = Schema.Union(
  [
    Schema.Struct({ PolicyType: ApplicationPolicyType }).annotate({
      title: "PolicyType",
    }),
    Schema.Struct({
      PolicyObjectIdentifier: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_1,
      ),
    }).annotate({ title: "PolicyObjectIdentifier" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ApplicationPolicy" });

const ApplicationPolicies = Schema.Struct({
  Critical: Schema.optionalKey(Schema.Boolean),
  Policies: Schema.Array(ApplicationPolicy).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100),
    Schema.isUnique(),
  ),
}).annotate({ identifier: "ApplicationPolicies" });

const ExtensionsV2 = Schema.Struct({
  KeyUsage: KeyUsage,
  ApplicationPolicies: Schema.optionalKey(ApplicationPolicies),
}).annotate({ identifier: "ExtensionsV2" });

const TemplateV2 = Schema.Struct({
  CertificateValidity: CertificateValidity,
  SupersededTemplates: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_2,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  ),
  PrivateKeyAttributes: PrivateKeyAttributesV2,
  PrivateKeyFlags: PrivateKeyFlagsV2,
  EnrollmentFlags: EnrollmentFlagsV2,
  SubjectNameFlags: SubjectNameFlagsV2,
  GeneralFlags: GeneralFlagsV2,
  Extensions: ExtensionsV2,
}).annotate({ identifier: "TemplateV2" });

const KeyUsagePropertyType = Schema.Literal("ALL").annotate({
  identifier: "KeyUsagePropertyType",
});

const KeyUsagePropertyFlags = Schema.Struct({
  Decrypt: Schema.optionalKey(Schema.Boolean),
  KeyAgreement: Schema.optionalKey(Schema.Boolean),
  Sign: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "KeyUsagePropertyFlags" });

const KeyUsageProperty = Schema.Union(
  [
    Schema.Struct({ PropertyType: KeyUsagePropertyType }).annotate({
      title: "PropertyType",
    }),
    Schema.Struct({ PropertyFlags: KeyUsagePropertyFlags }).annotate({
      title: "PropertyFlags",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "KeyUsageProperty" });

const PrivateKeyAlgorithm = Schema.Literals([
  "RSA",
  "ECDH_P256",
  "ECDH_P384",
  "ECDH_P521",
]).annotate({ identifier: "PrivateKeyAlgorithm" });

const PrivateKeyAttributesV3 = Schema.Struct({
  MinimalKeyLength: Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  KeySpec: KeySpec,
  CryptoProviders: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  ),
  KeyUsageProperty: KeyUsageProperty,
  Algorithm: PrivateKeyAlgorithm,
}).annotate({ identifier: "PrivateKeyAttributesV3" });

const ClientCompatibilityV3 = Schema.Literals([
  "WINDOWS_SERVER_2008",
  "WINDOWS_SERVER_2008_R2",
  "WINDOWS_SERVER_2012",
  "WINDOWS_SERVER_2012_R2",
  "WINDOWS_SERVER_2016",
]).annotate({ identifier: "ClientCompatibilityV3" });

const PrivateKeyFlagsV3 = Schema.Struct({
  ExportableKey: Schema.optionalKey(Schema.Boolean),
  StrongKeyProtectionRequired: Schema.optionalKey(Schema.Boolean),
  RequireAlternateSignatureAlgorithm: Schema.optionalKey(Schema.Boolean),
  ClientVersion: ClientCompatibilityV3,
}).annotate({ identifier: "PrivateKeyFlagsV3" });

const EnrollmentFlagsV3 = Schema.Struct({
  IncludeSymmetricAlgorithms: Schema.optionalKey(Schema.Boolean),
  UserInteractionRequired: Schema.optionalKey(Schema.Boolean),
  RemoveInvalidCertificateFromPersonalStore: Schema.optionalKey(Schema.Boolean),
  NoSecurityExtension: Schema.optionalKey(Schema.Boolean),
  EnableKeyReuseOnNtTokenKeysetStorageFull: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EnrollmentFlagsV3" });

const SubjectNameFlagsV3 = Schema.Struct({
  SanRequireDomainDns: Schema.optionalKey(Schema.Boolean),
  SanRequireSpn: Schema.optionalKey(Schema.Boolean),
  SanRequireDirectoryGuid: Schema.optionalKey(Schema.Boolean),
  SanRequireUpn: Schema.optionalKey(Schema.Boolean),
  SanRequireEmail: Schema.optionalKey(Schema.Boolean),
  SanRequireDns: Schema.optionalKey(Schema.Boolean),
  RequireDnsAsCn: Schema.optionalKey(Schema.Boolean),
  RequireEmail: Schema.optionalKey(Schema.Boolean),
  RequireCommonName: Schema.optionalKey(Schema.Boolean),
  RequireDirectoryPath: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SubjectNameFlagsV3" });

const GeneralFlagsV3 = Schema.Struct({
  AutoEnrollment: Schema.optionalKey(Schema.Boolean),
  MachineType: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "GeneralFlagsV3" });

const HashAlgorithm = Schema.Literals(["SHA256", "SHA384", "SHA512"]).annotate({
  identifier: "HashAlgorithm",
});

const ExtensionsV3 = Schema.Struct({
  KeyUsage: KeyUsage,
  ApplicationPolicies: Schema.optionalKey(ApplicationPolicies),
}).annotate({ identifier: "ExtensionsV3" });

const TemplateV3 = Schema.Struct({
  CertificateValidity: CertificateValidity,
  SupersededTemplates: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_2,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  ),
  PrivateKeyAttributes: PrivateKeyAttributesV3,
  PrivateKeyFlags: PrivateKeyFlagsV3,
  EnrollmentFlags: EnrollmentFlagsV3,
  SubjectNameFlags: SubjectNameFlagsV3,
  GeneralFlags: GeneralFlagsV3,
  HashAlgorithm: HashAlgorithm,
  Extensions: ExtensionsV3,
}).annotate({ identifier: "TemplateV3" });

const PrivateKeyAttributesV4 = Schema.Struct({
  MinimalKeyLength: Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  KeySpec: KeySpec,
  CryptoProviders: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  ),
  KeyUsageProperty: Schema.optionalKey(KeyUsageProperty),
  Algorithm: Schema.optionalKey(PrivateKeyAlgorithm),
}).annotate({ identifier: "PrivateKeyAttributesV4" });

const ClientCompatibilityV4 = Schema.Literals([
  "WINDOWS_SERVER_2012",
  "WINDOWS_SERVER_2012_R2",
  "WINDOWS_SERVER_2016",
]).annotate({ identifier: "ClientCompatibilityV4" });

const PrivateKeyFlagsV4 = Schema.Struct({
  ExportableKey: Schema.optionalKey(Schema.Boolean),
  StrongKeyProtectionRequired: Schema.optionalKey(Schema.Boolean),
  RequireAlternateSignatureAlgorithm: Schema.optionalKey(Schema.Boolean),
  RequireSameKeyRenewal: Schema.optionalKey(Schema.Boolean),
  UseLegacyProvider: Schema.optionalKey(Schema.Boolean),
  ClientVersion: ClientCompatibilityV4,
}).annotate({ identifier: "PrivateKeyFlagsV4" });

const EnrollmentFlagsV4 = Schema.Struct({
  IncludeSymmetricAlgorithms: Schema.optionalKey(Schema.Boolean),
  UserInteractionRequired: Schema.optionalKey(Schema.Boolean),
  RemoveInvalidCertificateFromPersonalStore: Schema.optionalKey(Schema.Boolean),
  NoSecurityExtension: Schema.optionalKey(Schema.Boolean),
  EnableKeyReuseOnNtTokenKeysetStorageFull: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EnrollmentFlagsV4" });

const SubjectNameFlagsV4 = Schema.Struct({
  SanRequireDomainDns: Schema.optionalKey(Schema.Boolean),
  SanRequireSpn: Schema.optionalKey(Schema.Boolean),
  SanRequireDirectoryGuid: Schema.optionalKey(Schema.Boolean),
  SanRequireUpn: Schema.optionalKey(Schema.Boolean),
  SanRequireEmail: Schema.optionalKey(Schema.Boolean),
  SanRequireDns: Schema.optionalKey(Schema.Boolean),
  RequireDnsAsCn: Schema.optionalKey(Schema.Boolean),
  RequireEmail: Schema.optionalKey(Schema.Boolean),
  RequireCommonName: Schema.optionalKey(Schema.Boolean),
  RequireDirectoryPath: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SubjectNameFlagsV4" });

const GeneralFlagsV4 = Schema.Struct({
  AutoEnrollment: Schema.optionalKey(Schema.Boolean),
  MachineType: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "GeneralFlagsV4" });

const ExtensionsV4 = Schema.Struct({
  KeyUsage: KeyUsage,
  ApplicationPolicies: Schema.optionalKey(ApplicationPolicies),
}).annotate({ identifier: "ExtensionsV4" });

const TemplateV4 = Schema.Struct({
  CertificateValidity: CertificateValidity,
  SupersededTemplates: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_2,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  ),
  PrivateKeyAttributes: PrivateKeyAttributesV4,
  PrivateKeyFlags: PrivateKeyFlagsV4,
  EnrollmentFlags: EnrollmentFlagsV4,
  SubjectNameFlags: SubjectNameFlagsV4,
  GeneralFlags: GeneralFlagsV4,
  HashAlgorithm: Schema.optionalKey(HashAlgorithm),
  Extensions: ExtensionsV4,
}).annotate({ identifier: "TemplateV4" });

const TemplateDefinition = Schema.Union(
  [
    Schema.Struct({ TemplateV2: TemplateV2 }).annotate({ title: "TemplateV2" }),
    Schema.Struct({ TemplateV3: TemplateV3 }).annotate({ title: "TemplateV3" }),
    Schema.Struct({ TemplateV4: TemplateV4 }).annotate({ title: "TemplateV4" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TemplateDefinition" });

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "Tags" });

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String,
).annotate({ identifier: "Tags_1" });

export type AWSTemplateProps = typeof AWSTemplatePropsSchema.Type;

export const AWSTemplateResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pcaconnectorad",
  resource: "template",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ConnectorArn"], ["Name"]],
  },
  primaryIdentifier: ["/properties/TemplateArn"],
});

export const AWSTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ConnectorArn: Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(200),
      resourcePattern_4,
    ),
    Definition: TemplateDefinition,
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
    ReenrollAllCertificateHolders: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSTemplateResourceSchema,
);

export type AWSTemplateOutputs = typeof AWSTemplateOutputsSchema.Type;

export const AWSTemplateOutputsSchema = Schema.Struct({
  TemplateArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(200),
      resourcePattern_5,
    ),
  ),
});

export type AWSTemplateRequest = typeof AWSTemplateRequestSchema.Type;

export const AWSTemplateRequestSchema = Schema.Struct({
  ConnectorArn: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(200),
    resourcePattern_4,
  ),
  Definition: TemplateDefinition,
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  ReenrollAllCertificateHolders: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pcaconnectorad"),
  resource: Schema.tag("template"),
});

/**
 * The AWSTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTemplateResource<
  Props = AWSTemplateProps,
> extends ResourceDeclaration<
  typeof AWSTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The TemplateArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TemplateArn() {
    return this.readOutput(
      "TemplateArn",
      Schema.requiredKey(AWSTemplateOutputsSchema.fields.TemplateArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTemplateResource(fields);
}

/**
 * The AWSTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTemplate = Effect.fn("AWSTemplate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTemplatePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTemplateResourceTypeSchema,
    {
      propsSchema: AWSTemplatePropsSchema,
      requestSchema: AWSTemplateRequestSchema,
      outputsSchema: AWSTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTemplateResource = createAWSTemplateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
