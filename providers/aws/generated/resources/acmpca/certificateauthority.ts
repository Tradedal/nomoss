// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const CustomObjectIdentifier = Schema.String.annotate({
  description: "String that contains X.509 ObjectIdentifier information.",
  identifier: "CustomObjectIdentifier",
});

const CustomAttribute = Schema.Struct({
  ObjectIdentifier: CustomObjectIdentifier,
  Value: Schema.String,
}).annotate({
  description: "Structure that contains X.500 attribute type and value.",
  identifier: "CustomAttribute",
});

const CustomAttributeList = Schema.Array(CustomAttribute).annotate({
  description:
    "Array of X.500 attribute type and value. CustomAttributes cannot be used along with pre-defined attributes.",
  identifier: "CustomAttributeList",
});

const Subject = Schema.Struct({
  Country: Schema.optionalKey(Schema.String),
  Organization: Schema.optionalKey(Schema.String),
  OrganizationalUnit: Schema.optionalKey(Schema.String),
  DistinguishedNameQualifier: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(Schema.String),
  CommonName: Schema.optionalKey(Schema.String),
  SerialNumber: Schema.optionalKey(Schema.String),
  Locality: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  Surname: Schema.optionalKey(Schema.String),
  GivenName: Schema.optionalKey(Schema.String),
  Initials: Schema.optionalKey(Schema.String),
  Pseudonym: Schema.optionalKey(Schema.String),
  GenerationQualifier: Schema.optionalKey(Schema.String),
  CustomAttributes: Schema.optionalKey(CustomAttributeList),
}).annotate({
  description:
    "Structure that contains X.500 distinguished name information for your CA.",
  identifier: "Subject",
});

const CrlDistributionPointExtensionConfiguration = Schema.Struct({
  OmitExtension: Schema.Boolean,
}).annotate({
  description:
    "Configures the default behavior of the CRL Distribution Point extension for certificates issued by your certificate authority",
  identifier: "CrlDistributionPointExtensionConfiguration",
});

const CrlConfiguration = Schema.Struct({
  Enabled: Schema.Boolean,
  ExpirationInDays: Schema.optionalKey(Schema.Int),
  CustomCname: Schema.optionalKey(Schema.String),
  S3BucketName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("s3"),
            resource: Schema.Literal("bucket"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  S3ObjectAcl: Schema.optionalKey(Schema.String),
  CrlDistributionPointExtensionConfiguration: Schema.optionalKey(
    CrlDistributionPointExtensionConfiguration,
  ),
  CrlType: Schema.optionalKey(Schema.String),
  CustomPath: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "Your certificate authority can create and maintain a certificate revocation list (CRL). A CRL contains information about certificates that have been revoked.",
  identifier: "CrlConfiguration",
});

const OcspConfiguration = Schema.Struct({
  Enabled: Schema.Boolean,
  OcspCustomCname: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "Helps to configure online certificate status protocol (OCSP) responder for your certificate authority",
  identifier: "OcspConfiguration",
});

const RevocationConfiguration = Schema.Struct({
  CrlConfiguration: Schema.optionalKey(CrlConfiguration),
  OcspConfiguration: Schema.optionalKey(OcspConfiguration),
}).annotate({
  description: "Certificate Authority revocation information.",
  identifier: "RevocationConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

const KeyUsage = Schema.Struct({
  DigitalSignature: Schema.optionalKey(Schema.Boolean),
  NonRepudiation: Schema.optionalKey(Schema.Boolean),
  KeyEncipherment: Schema.optionalKey(Schema.Boolean),
  DataEncipherment: Schema.optionalKey(Schema.Boolean),
  KeyAgreement: Schema.optionalKey(Schema.Boolean),
  KeyCertSign: Schema.optionalKey(Schema.Boolean),
  CRLSign: Schema.optionalKey(Schema.Boolean),
  EncipherOnly: Schema.optionalKey(Schema.Boolean),
  DecipherOnly: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: "Structure that contains X.509 KeyUsage information.",
  identifier: "KeyUsage",
});

const AccessMethodType = Schema.String.annotate({
  description:
    "Pre-defined enum string for X.509 AccessMethod ObjectIdentifiers.",
  identifier: "AccessMethodType",
});

const AccessMethod = Schema.Struct({
  CustomObjectIdentifier: Schema.optionalKey(CustomObjectIdentifier),
  AccessMethodType: Schema.optionalKey(AccessMethodType),
}).annotate({
  description:
    "Structure that contains X.509 AccessMethod information. Assign one and ONLY one field.",
  identifier: "AccessMethod",
});

const OtherName = Schema.Struct({
  TypeId: CustomObjectIdentifier,
  Value: Schema.String,
}).annotate({
  description: "Structure that contains X.509 OtherName information.",
  identifier: "OtherName",
});

const Rfc822Name = Schema.String.annotate({
  description: "String that contains X.509 Rfc822Name information.",
  identifier: "Rfc822Name",
});

const DnsName = Schema.String.annotate({
  description: "String that contains X.509 DnsName information.",
  identifier: "DnsName",
});

const EdiPartyName = Schema.Struct({
  PartyName: Schema.String,
  NameAssigner: Schema.optionalKey(Schema.String),
}).annotate({
  description: "Structure that contains X.509 EdiPartyName information.",
  identifier: "EdiPartyName",
});

const UniformResourceIdentifier = Schema.String.annotate({
  description:
    "String that contains X.509 UniformResourceIdentifier information.",
  identifier: "UniformResourceIdentifier",
});

const IpAddress = Schema.String.annotate({
  description: "String that contains X.509 IpAddress information.",
  identifier: "IpAddress",
});

const GeneralName = Schema.Struct({
  OtherName: Schema.optionalKey(OtherName),
  Rfc822Name: Schema.optionalKey(Rfc822Name),
  DnsName: Schema.optionalKey(DnsName),
  DirectoryName: Schema.optionalKey(Subject),
  EdiPartyName: Schema.optionalKey(EdiPartyName),
  UniformResourceIdentifier: Schema.optionalKey(UniformResourceIdentifier),
  IpAddress: Schema.optionalKey(IpAddress),
  RegisteredId: Schema.optionalKey(CustomObjectIdentifier),
}).annotate({
  description:
    "Structure that contains X.509 GeneralName information. Assign one and ONLY one field.",
  identifier: "GeneralName",
});

const AccessDescription = Schema.Struct({
  AccessMethod: AccessMethod,
  AccessLocation: GeneralName,
}).annotate({
  description: "Structure that contains X.509 AccessDescription information.",
  identifier: "AccessDescription",
});

const SubjectInformationAccess = Schema.Array(AccessDescription).annotate({
  description: "Array of X.509 AccessDescription.",
  identifier: "SubjectInformationAccess",
});

const CsrExtensions = Schema.Struct({
  KeyUsage: Schema.optionalKey(KeyUsage),
  SubjectInformationAccess: Schema.optionalKey(SubjectInformationAccess),
}).annotate({
  description:
    "Structure that contains CSR pass though extensions information.",
  identifier: "CsrExtensions",
});

const Arn = Schema.String.annotate({ identifier: "Arn" });

const CrlConfiguration_1 = Schema.Struct({
  Enabled: Schema.Boolean,
  ExpirationInDays: Schema.optionalKey(Schema.Int),
  CustomCname: Schema.optionalKey(Schema.String),
  S3BucketName: Schema.optionalKey(Schema.String),
  S3ObjectAcl: Schema.optionalKey(Schema.String),
  CrlDistributionPointExtensionConfiguration: Schema.optionalKey(
    CrlDistributionPointExtensionConfiguration,
  ),
  CrlType: Schema.optionalKey(Schema.String),
  CustomPath: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "Your certificate authority can create and maintain a certificate revocation list (CRL). A CRL contains information about certificates that have been revoked.",
  identifier: "CrlConfiguration_1",
});

const RevocationConfiguration_1 = Schema.Struct({
  CrlConfiguration: Schema.optionalKey(CrlConfiguration_1),
  OcspConfiguration: Schema.optionalKey(OcspConfiguration),
}).annotate({
  description: "Certificate Authority revocation information.",
  identifier: "RevocationConfiguration_1",
});

export type AWSCertificateAuthorityProps =
  typeof AWSCertificateAuthorityPropsSchema.Type;

export const AWSCertificateAuthorityResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "acmpca",
    resource: "certificateauthority",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Type"],
        ["KeyAlgorithm"],
        ["SigningAlgorithm"],
        ["Subject"],
        ["CsrExtensions"],
        ["KeyStorageSecurityStandard"],
        ["UsageMode"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSCertificateAuthorityPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Type: Schema.String.annotate({
      description: "The type of the certificate authority.",
    }),
    KeyAlgorithm: Schema.String.annotate({
      description:
        "Public key algorithm and size, in bits, of the key pair that your CA creates when it issues a certificate.",
    }),
    SigningAlgorithm: Schema.String.annotate({
      description: "Algorithm your CA uses to sign certificate requests.",
    }),
    Subject: Subject,
    RevocationConfiguration: Schema.optionalKey(RevocationConfiguration),
    Tags: Schema.optionalKey(ResourceInputItems),
    CsrExtensions: Schema.optionalKey(CsrExtensions),
    KeyStorageSecurityStandard: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "KeyStorageSecurityStadard defines a cryptographic key management compliance standard used for handling CA keys.",
      }),
    ),
    UsageMode: Schema.optionalKey(
      Schema.String.annotate({
        description: "Usage mode of the ceritificate authority.",
      }),
    ),
  }),
  AWSCertificateAuthorityResourceSchema,
);

export type AWSCertificateAuthorityOutputs =
  typeof AWSCertificateAuthorityOutputsSchema.Type;

export const AWSCertificateAuthorityOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  CertificateSigningRequest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The base64 PEM-encoded certificate signing request (CSR) for your certificate authority certificate.",
    }),
  ),
});

export type AWSCertificateAuthorityRequest =
  typeof AWSCertificateAuthorityRequestSchema.Type;

export const AWSCertificateAuthorityRequestSchema = Schema.Struct({
  Type: Schema.String.annotate({
    description: "The type of the certificate authority.",
  }),
  KeyAlgorithm: Schema.String.annotate({
    description:
      "Public key algorithm and size, in bits, of the key pair that your CA creates when it issues a certificate.",
  }),
  SigningAlgorithm: Schema.String.annotate({
    description: "Algorithm your CA uses to sign certificate requests.",
  }),
  Subject: Subject,
  RevocationConfiguration: Schema.optionalKey(RevocationConfiguration_1),
  Tags: Schema.optionalKey(ResourceInputItems),
  CsrExtensions: Schema.optionalKey(CsrExtensions),
  KeyStorageSecurityStandard: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "KeyStorageSecurityStadard defines a cryptographic key management compliance standard used for handling CA keys.",
    }),
  ),
  UsageMode: Schema.optionalKey(
    Schema.String.annotate({
      description: "Usage mode of the ceritificate authority.",
    }),
  ),
});

/**
 * The AWSCertificateAuthorityResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCertificateAuthorityResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("acmpca"),
  resource: Schema.tag("certificateauthority"),
});

/**
 * The AWSCertificateAuthorityResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCertificateAuthorityResource<
  Props = AWSCertificateAuthorityProps,
> extends ResourceDeclaration<
  typeof AWSCertificateAuthorityResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCertificateAuthorityOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CertificateSigningRequest getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateSigningRequest() {
    return this.readOutput(
      "CertificateSigningRequest",
      Schema.requiredKey(
        AWSCertificateAuthorityOutputsSchema.fields.CertificateSigningRequest,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCertificateAuthorityOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSCertificateAuthorityOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCertificateAuthorityDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCertificateAuthorityDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCertificateAuthorityResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCertificateAuthorityResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCertificateAuthorityResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCertificateAuthorityResource(fields);
}

/**
 * The AWSCertificateAuthority function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCertificateAuthority = Effect.fn("AWSCertificateAuthority")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCertificateAuthorityProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSCertificateAuthorityPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCertificateAuthorityResourceTypeSchema,
      {
        propsSchema: AWSCertificateAuthorityPropsSchema,
        requestSchema: AWSCertificateAuthorityRequestSchema,
        outputsSchema: AWSCertificateAuthorityOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCertificateAuthorityResource =
      createAWSCertificateAuthorityDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
