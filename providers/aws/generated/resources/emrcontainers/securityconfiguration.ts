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
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::\\d{12}:role\\/.+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
);

const EksInfo = Schema.Struct({
  Namespace: Schema.optionalKey(
    Schema.String.annotate({ description: "The EKS namespace." }),
  ),
}).annotate({ description: "EKS information.", identifier: "EksInfo" });

const ContainerInfo = Schema.Struct({
  EksInfo: Schema.optionalKey(EksInfo),
}).annotate({
  description: "Container information.",
  identifier: "ContainerInfo",
});

const ContainerProvider = Schema.Struct({
  Type: Schema.Literal("EKS").annotate({
    description: "The container provider type.",
  }),
  Id: Schema.String.annotate({ description: "The container provider ID." }),
  Info: Schema.optionalKey(ContainerInfo),
}).annotate({
  description: "Container provider information.",
  identifier: "ContainerProvider",
});

const SecureNamespaceInfo = Schema.Struct({
  ClusterId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the cluster." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
    ),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({ description: "The namespace." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
    ),
  ),
}).annotate({
  description: "Secure namespace information for Lake Formation.",
  identifier: "SecureNamespaceInfo",
});

const LakeFormationConfiguration = Schema.Struct({
  AuthorizedSessionTagValue: Schema.optionalKey(
    Schema.String.annotate({
      description: "The session tag to authorize Lake Formation access.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  SecureNamespaceInfo: Schema.optionalKey(SecureNamespaceInfo),
  QueryEngineRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the query engine role.",
    }).check(resourcePattern_1),
  ),
  QueryAccessControlEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether query access control is enabled.",
    }),
  ),
}).annotate({
  description: "Lake Formation configuration.",
  identifier: "LakeFormationConfiguration",
});

const AuthorizationConfiguration = Schema.Struct({
  LakeFormationConfiguration: Schema.optionalKey(LakeFormationConfiguration),
}).annotate({
  description: "Authorization configuration for the security configuration.",
  identifier: "AuthorizationConfiguration",
});

const IdentityCenterConfiguration = Schema.Struct({
  EnableIdentityCenter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to enable Identity Center integration.",
    }),
  ),
  IdentityCenterApplicationAssignmentRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether Identity Center application assignment is required.",
    }),
  ),
  IdentityCenterInstanceARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the Identity Center instance.",
    }).check(resourcePattern_2),
  ),
}).annotate({
  description: "Identity Center configuration.",
  identifier: "IdentityCenterConfiguration",
});

const IAMConfiguration = Schema.Struct({
  SystemRole: Schema.optionalKey(
    Schema.String.annotate({ description: "The system role ARN." }).check(
      resourcePattern_1,
    ),
  ),
}).annotate({
  description: "IAM configuration.",
  identifier: "IAMConfiguration",
});

const AuthenticationConfiguration = Schema.Struct({
  IdentityCenterConfiguration: Schema.optionalKey(IdentityCenterConfiguration),
  IAMConfiguration: Schema.optionalKey(IAMConfiguration),
}).annotate({
  description: "Authentication configuration for the security configuration.",
  identifier: "AuthenticationConfiguration",
});

const TLSCertificateConfiguration = Schema.Struct({
  CertificateProviderType: Schema.optionalKey(
    Schema.Literal("PEM").annotate({
      description: "The certificate provider type.",
    }),
  ),
  PublicKeySecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the secret containing the public key.",
    }),
  ),
  PrivateKeySecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the secret containing the private key.",
    }),
  ),
}).annotate({
  description: "TLS certificate configuration for in-transit encryption.",
  identifier: "TLSCertificateConfiguration",
});

const InTransitEncryptionConfiguration = Schema.Struct({
  TLSCertificateConfiguration: Schema.optionalKey(TLSCertificateConfiguration),
}).annotate({
  description: "In-transit encryption configuration.",
  identifier: "InTransitEncryptionConfiguration",
});

const S3EncryptionConfiguration = Schema.Struct({
  EncryptionOption: Schema.optionalKey(
    Schema.Literals(["SSE-S3", "SSE-KMS", "CSE-KMS"]).annotate({
      description: "The S3 encryption option.",
    }),
  ),
  KMSKeyId: Schema.optionalKey(
    Schema.String.annotate({ description: "The KMS key ID for encryption." }),
  ),
}).annotate({
  description: "S3 encryption configuration.",
  identifier: "S3EncryptionConfiguration",
});

const LocalDiskEncryptionConfiguration = Schema.Struct({
  EncryptionKeyProviderType: Schema.optionalKey(
    Schema.Literal("AwsKms").annotate({
      description: "The encryption key provider type.",
    }),
  ),
  AwsKmsKeyId: Schema.optionalKey(
    Schema.String.annotate({ description: "The AWS KMS key ID." }),
  ),
}).annotate({
  description: "Local disk encryption configuration.",
  identifier: "LocalDiskEncryptionConfiguration",
});

const AtRestEncryptionConfiguration = Schema.Struct({
  S3EncryptionConfiguration: Schema.optionalKey(S3EncryptionConfiguration),
  LocalDiskEncryptionConfiguration: Schema.optionalKey(
    LocalDiskEncryptionConfiguration,
  ),
}).annotate({
  description: "At-rest encryption configuration.",
  identifier: "AtRestEncryptionConfiguration",
});

const EncryptionConfiguration = Schema.Struct({
  InTransitEncryptionConfiguration: Schema.optionalKey(
    InTransitEncryptionConfiguration,
  ),
  AtRestEncryptionConfiguration: Schema.optionalKey(
    AtRestEncryptionConfiguration,
  ),
}).annotate({
  description: "Encryption configuration for the security configuration.",
  identifier: "EncryptionConfiguration",
});

const SecurityConfigurationData = Schema.Struct({
  AuthorizationConfiguration: Schema.optionalKey(AuthorizationConfiguration),
  AuthenticationConfiguration: Schema.optionalKey(AuthenticationConfiguration),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
}).annotate({
  description:
    "Security configuration data containing encryption and authorization settings.",
  identifier: "SecurityConfigurationData",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag." }),
  Value: Schema.String.annotate({ description: "The value for the tag." }),
}).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) for this security configuration.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the security configuration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  ),
  ContainerProvider: Schema.optionalKey(ContainerProvider),
  SecurityConfigurationData: SecurityConfigurationData,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An array of key-value pairs to apply to this security configuration.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSSecurityConfigurationProps =
  typeof AWSSecurityConfigurationPropsSchema.Type;

export const AWSSecurityConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "emrcontainers",
    resource: "securityconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["SecurityConfigurationData"],
        ["Name"],
        ["ContainerProvider"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSSecurityConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSecurityConfigurationResourceSchema,
);

export type AWSSecurityConfigurationOutputs =
  typeof AWSSecurityConfigurationOutputsSchema.Type;

export const AWSSecurityConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the security configuration.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the security configuration.",
    }),
  ),
});

export type AWSSecurityConfigurationRequest =
  typeof AWSSecurityConfigurationRequestSchema.Type;

export const AWSSecurityConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSSecurityConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("emrcontainers"),
  resource: Schema.tag("securityconfiguration"),
});

/**
 * The AWSSecurityConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityConfigurationResource<
  Props = AWSSecurityConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSSecurityConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSecurityConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSecurityConfigurationOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSecurityConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSecurityConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSecurityConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityConfigurationResource(fields);
}

/**
 * The AWSSecurityConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityConfiguration = Effect.fn("AWSSecurityConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecurityConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSecurityConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecurityConfigurationResourceTypeSchema,
      {
        propsSchema: AWSSecurityConfigurationPropsSchema,
        requestSchema: AWSSecurityConfigurationRequestSchema,
        outputsSchema: AWSSecurityConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecurityConfigurationResource =
      createAWSSecurityConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
