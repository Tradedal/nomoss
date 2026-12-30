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

const Qualifier = Schema.Struct({
  CpsUri: Schema.String.annotate({
    description:
      "Contains a pointer to a certification practice statement (CPS) published by the CA.",
  }),
}).annotate({
  description:
    "Defines a ``PolicyInformation`` qualifier. AWS Private CA supports the [certification practice statement (CPS) qualifier](https://docs.aws.amazon.com/https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.1.4) defined in RFC 5280.",
  identifier: "Qualifier",
});

const PolicyQualifierInfo = Schema.Struct({
  PolicyQualifierId: Schema.String.annotate({
    description: "Identifies the qualifier modifying a ``CertPolicyId``.",
  }),
  Qualifier: Qualifier,
}).annotate({
  description:
    "Modifies the ``CertPolicyId`` of a ``PolicyInformation`` object with a qualifier. AWS Private CA supports the certification practice statement (CPS) qualifier.",
  identifier: "PolicyQualifierInfo",
});

const PolicyQualifierInfoList = Schema.Array(PolicyQualifierInfo).annotate({
  identifier: "PolicyQualifierInfoList",
});

const PolicyInformation = Schema.Struct({
  CertPolicyId: CustomObjectIdentifier,
  PolicyQualifiers: Schema.optionalKey(PolicyQualifierInfoList),
}).annotate({
  description: "Defines the X.509 ``CertificatePolicies`` extension.",
  identifier: "PolicyInformation",
});

const CertificatePolicyList = Schema.Array(PolicyInformation).annotate({
  identifier: "CertificatePolicyList",
});

const ExtendedKeyUsage = Schema.Struct({
  ExtendedKeyUsageType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies a standard ``ExtendedKeyUsage`` as defined as in [RFC 5280](https://docs.aws.amazon.com/https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.1.12).",
    }),
  ),
  ExtendedKeyUsageObjectIdentifier: Schema.optionalKey(CustomObjectIdentifier),
}).annotate({
  description:
    "Specifies additional purposes for which the certified public key may be used other than basic purposes indicated in the ``KeyUsage`` extension.",
  identifier: "ExtendedKeyUsage",
});

const ExtendedKeyUsageList = Schema.Array(ExtendedKeyUsage).annotate({
  identifier: "ExtendedKeyUsageList",
});

const KeyUsage = Schema.Struct({
  DigitalSignature: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Key can be used for digital signing.",
    }),
  ),
  NonRepudiation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Key can be used for non-repudiation.",
    }),
  ),
  KeyEncipherment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Key can be used to encipher data.",
    }),
  ),
  DataEncipherment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Key can be used to decipher data.",
    }),
  ),
  KeyAgreement: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Key can be used in a key-agreement protocol.",
    }),
  ),
  KeyCertSign: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Key can be used to sign certificates.",
    }),
  ),
  CRLSign: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Key can be used to sign CRLs." }),
  ),
  EncipherOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Key can be used only to encipher data.",
    }),
  ),
  DecipherOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Key can be used only to decipher data.",
    }),
  ),
}).annotate({
  description:
    "Defines one or more purposes for which the key contained in the certificate can be used. Default value for each option is false.",
  identifier: "KeyUsage",
});

const OtherName = Schema.Struct({
  TypeId: CustomObjectIdentifier,
  Value: Schema.String.annotate({ description: "Specifies an OID value." }),
}).annotate({
  description:
    "Defines a custom ASN.1 X.400 ``GeneralName`` using an object identifier (OID) and value. The OID must satisfy the regular expression shown below. For more information, see NIST's definition of [Object Identifier (OID)](https://docs.aws.amazon.com/https://csrc.nist.gov/glossary/term/Object_Identifier).",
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

const CustomAttribute = Schema.Struct({
  ObjectIdentifier: CustomObjectIdentifier,
  Value: Schema.String.annotate({
    description:
      "Specifies the attribute value of relative distinguished name (RDN).",
  }),
}).annotate({
  description: "Defines the X.500 relative distinguished name (RDN).",
  identifier: "CustomAttribute",
});

const CustomAttributeList = Schema.Array(CustomAttribute).annotate({
  description:
    "Array of X.500 attribute type and value. CustomAttributes cannot be used along with pre-defined attributes.",
  identifier: "CustomAttributeList",
});

const Subject = Schema.Struct({
  Country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Two-digit code that specifies the country in which the certificate subject located.",
    }),
  ),
  Organization: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Legal name of the organization with which the certificate subject is affiliated.",
    }),
  ),
  OrganizationalUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A subdivision or unit of the organization (such as sales or finance) with which the certificate subject is affiliated.",
    }),
  ),
  DistinguishedNameQualifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "Disambiguating information for the certificate subject.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "State in which the subject of the certificate is located.",
    }),
  ),
  CommonName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For CA and end-entity certificates in a private PKI, the common name (CN) can be any string within the length limit.\n Note: In publicly trusted certificates, the common name must be a fully qualified domain name (FQDN) associated with the certificate subject.",
    }),
  ),
  SerialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "The certificate serial number." }),
  ),
  Locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The locality (such as a city or town) in which the certificate subject is located.",
    }),
  ),
  Title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A title such as Mr. or Ms., which is pre-pended to the name to refer formally to the certificate subject.",
    }),
  ),
  Surname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Family name. In the US and the UK, for example, the surname of an individual is ordered last. In Asian cultures the surname is typically ordered first.",
    }),
  ),
  GivenName: Schema.optionalKey(
    Schema.String.annotate({ description: "First name." }),
  ),
  Initials: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Concatenation that typically contains the first letter of the *GivenName*, the first letter of the middle name if one exists, and the first letter of the *Surname*.",
    }),
  ),
  Pseudonym: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Typically a shortened version of a longer *GivenName*. For example, Jonathan is often shortened to John. Elizabeth is often shortened to Beth, Liz, or Eliza.",
    }),
  ),
  GenerationQualifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Typically a qualifier appended to the name of an individual. Examples include Jr. for junior, Sr. for senior, and III for third.",
    }),
  ),
  CustomAttributes: Schema.optionalKey(CustomAttributeList),
}).annotate({
  description:
    "Contains information about the certificate subject. The ``Subject`` field in the certificate identifies the entity that owns or controls the public key in the certificate. The entity can be a user, computer, device, or service. The ``Subject``must contain an X.500 distinguished name (DN). A DN is a sequence of relative distinguished names (RDNs). The RDNs are separated by commas in the certificate.",
  identifier: "Subject",
});

const EdiPartyName = Schema.Struct({
  PartyName: Schema.String.annotate({
    description: "Specifies the party name.",
  }),
  NameAssigner: Schema.String.annotate({
    description: "Specifies the name assigner.",
  }),
}).annotate({
  description:
    "Describes an Electronic Data Interchange (EDI) entity as described in as defined in [Subject Alternative Name](https://docs.aws.amazon.com/https://datatracker.ietf.org/doc/html/rfc5280) in RFC 5280.",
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
    "Describes an ASN.1 X.400 ``GeneralName`` as defined in [RFC 5280](https://docs.aws.amazon.com/https://datatracker.ietf.org/doc/html/rfc5280). Only one of the following naming options should be provided. Providing more than one option results in an ``InvalidArgsException`` error.",
  identifier: "GeneralName",
});

const GeneralNameList = Schema.Array(GeneralName).annotate({
  identifier: "GeneralNameList",
});

const CustomExtension = Schema.Struct({
  Critical: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Specifies the critical flag of the X.509 extension.",
    }),
  ),
  ObjectIdentifier: CustomObjectIdentifier,
  Value: Schema.String.annotate({
    description: "Specifies the base64-encoded value of the X.509 extension.",
  }),
}).annotate({
  description:
    "Specifies the X.509 extension information for a certificate.\n Extensions present in ``CustomExtensions`` follow the ``ApiPassthrough``[template rules](https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations).",
  identifier: "CustomExtension",
});

const CustomExtensionList = Schema.Array(CustomExtension).annotate({
  description: "Array of X.509 extensions for a certificate.",
  identifier: "CustomExtensionList",
});

const Extensions = Schema.Struct({
  CertificatePolicies: Schema.optionalKey(CertificatePolicyList),
  ExtendedKeyUsage: Schema.optionalKey(ExtendedKeyUsageList),
  KeyUsage: Schema.optionalKey(KeyUsage),
  SubjectAlternativeNames: Schema.optionalKey(GeneralNameList),
  CustomExtensions: Schema.optionalKey(CustomExtensionList),
}).annotate({
  description: "Contains X.509 extension information for a certificate.",
  identifier: "Extensions",
});

const ApiPassthrough = Schema.Struct({
  Extensions: Schema.optionalKey(Extensions),
  Subject: Schema.optionalKey(Subject),
}).annotate({
  description:
    "Contains X.509 certificate information to be placed in an issued certificate. An ``APIPassthrough`` or ``APICSRPassthrough`` template variant must be selected, or else this parameter is ignored.\n If conflicting or duplicate certificate information is supplied from other sources, AWS Private CA applies [order of operation rules](https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations) to determine what information is used.",
  identifier: "ApiPassthrough",
});

const Arn = Schema.String.annotate({ identifier: "Arn" });

const Validity = Schema.Struct({
  Value: Schema.Number.annotate({
    description:
      "A long integer interpreted according to the value of ``Type``, below.",
  }).check(Schema.isFinite()),
  Type: Schema.String.annotate({
    description:
      "Specifies whether the ``Value`` parameter represents days, months, or years.",
  }),
}).annotate({
  description:
    "Length of time for which the certificate issued by your private certificate authority (CA), or by the private CA itself, is valid in days, months, or years. You can issue a certificate by calling the ``IssueCertificate`` operation.",
  identifier: "Validity",
});

export type AWSCertificateProps = typeof AWSCertificatePropsSchema.Type;

export const AWSCertificateResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "acmpca",
    resource: "certificate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ApiPassthrough"],
        ["CertificateAuthorityArn"],
        ["CertificateSigningRequest"],
        ["SigningAlgorithm"],
        ["TemplateArn"],
        ["Validity"],
        ["ValidityNotBefore"],
      ],
    },
    primaryIdentifier: [
      "/properties/Arn",
      "/properties/CertificateAuthorityArn",
    ],
  },
);

export const AWSCertificatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApiPassthrough: Schema.optionalKey(ApiPassthrough),
    CertificateAuthorityArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("acmpca"),
            resource: Schema.Literal("certificateauthority"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Arn,
    ]),
    CertificateSigningRequest: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("acmpca"),
            resource: Schema.Literal("certificateauthority"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["CertificateSigningRequest"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The certificate signing request (CSR) for the certificate.",
      }).check(Schema.isMinLength(1)),
    ]),
    SigningAlgorithm: Schema.String.annotate({
      description:
        "The name of the algorithm that will be used to sign the certificate to be issued.\n This parameter should not be confused with the ``SigningAlgorithm`` parameter used to sign a CSR in the ``CreateCertificateAuthority`` action.\n  The specified signing algorithm family (RSA or ECDSA) must match the algorithm family of the CA's secret key.",
    }),
    TemplateArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("acmpca"),
              resource: Schema.Literal("certificateauthority"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Arn,
      ]),
    ),
    Validity: Validity,
    ValidityNotBefore: Schema.optionalKey(Validity),
  }),
  AWSCertificateResourceSchema,
);

export type AWSCertificateOutputs = typeof AWSCertificateOutputsSchema.Type;

export const AWSCertificateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  Certificate: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  CertificateAuthorityArn: Arn,
});

export type AWSCertificateRequest = typeof AWSCertificateRequestSchema.Type;

export const AWSCertificateRequestSchema = Schema.Struct({
  ApiPassthrough: Schema.optionalKey(ApiPassthrough),
  CertificateAuthorityArn: Arn,
  CertificateSigningRequest: Schema.String.annotate({
    description: "The certificate signing request (CSR) for the certificate.",
  }).check(Schema.isMinLength(1)),
  SigningAlgorithm: Schema.String.annotate({
    description:
      "The name of the algorithm that will be used to sign the certificate to be issued.\n This parameter should not be confused with the ``SigningAlgorithm`` parameter used to sign a CSR in the ``CreateCertificateAuthority`` action.\n  The specified signing algorithm family (RSA or ECDSA) must match the algorithm family of the CA's secret key.",
  }),
  TemplateArn: Schema.optionalKey(Arn),
  Validity: Validity,
  ValidityNotBefore: Schema.optionalKey(Validity),
});

/**
 * The AWSCertificateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("acmpca"),
  resource: Schema.tag("certificate"),
});

/**
 * The AWSCertificateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCertificateResource<
  Props = AWSCertificateProps,
> extends ResourceDeclaration<
  typeof AWSCertificateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Certificate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Certificate() {
    return this.readOutput(
      "Certificate",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.Certificate),
    );
  }
  /**
   * The CertificateAuthorityArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateAuthorityArn() {
    return this.readOutput(
      "CertificateAuthorityArn",
      AWSCertificateOutputsSchema.fields.CertificateAuthorityArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCertificateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCertificateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCertificateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCertificateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCertificateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCertificateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCertificateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCertificateResource(fields);
}

/**
 * The AWSCertificate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCertificate = Effect.fn("AWSCertificate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCertificateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCertificatePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCertificateResourceTypeSchema,
    {
      propsSchema: AWSCertificatePropsSchema,
      requestSchema: AWSCertificateRequestSchema,
      outputsSchema: AWSCertificateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCertificateResource = createAWSCertificateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
