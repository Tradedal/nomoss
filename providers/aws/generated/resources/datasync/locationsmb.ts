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
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z-0-9]+:[0-9]{12}:secret:.*|)$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):kms:[a-z-0-9]+:[0-9]{12}:key\\/.*|)$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*|)$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^([A-Za-z0-9]+[A-Za-z0-9-.]*)*[A-Za-z0-9-]*[A-Za-z0-9]$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^.{0,104}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[^\\x5B\\x5D\\\\/:;|=,+*?]{1,104}$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp("^(efs|nfs|s3|smb|fsxw):\\/\\/[a-zA-Z0-9./\\-]+$", "u"),
);

const MountOptions = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.Literals(["AUTOMATIC", "SMB1", "SMB2_0", "SMB2", "SMB3"]).annotate({
      description:
        "The specific SMB version that you want DataSync to use to mount your SMB share.",
    }),
  ),
}).annotate({
  description: "The mount options used by DataSync to access the SMB server.",
  identifier: "MountOptions",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description: "The value for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const CmkSecretConfig = Schema.Struct({
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the ARN for an AWS Secrets Manager secret, managed by DataSync.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the ARN for the customer-managed AWS KMS key used to encrypt the secret specified for SecretArn. DataSync provides this key to AWS Secrets Manager.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_4),
  ),
}).annotate({
  description:
    "Specifies configuration information for a DataSync-managed secret, such as a password or set of credentials that DataSync uses to access a specific transfer location, and a customer-managed AWS KMS key.",
  identifier: "CmkSecretConfig",
});

const CustomSecretConfig = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description:
      "Specifies the ARN for a customer created AWS Secrets Manager secret.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  SecretAccessRoleArn: Schema.String.annotate({
    description:
      "Specifies the ARN for the AWS Identity and Access Management role that DataSync uses to access the secret specified for SecretArn.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_5),
}).annotate({
  description:
    "Specifies configuration information for a customer-managed secret, such as a password or set of credentials that DataSync uses to access a specific transfer location, and an IAM role that DataSync can assume and access the customer-managed secret.",
  identifier: "CustomSecretConfig",
});

const ResourceInputProperties = Schema.Struct({
  AgentArns: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_6),
  )
    .annotate({
      description:
        "The Amazon Resource Names (ARNs) of agents to use for a Simple Message Block (SMB) location.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(8)),
  Domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Windows domain that the SMB server belongs to.",
    }).check(Schema.isMaxCodePoints(253), resourcePattern_7),
  ),
  MountOptions: Schema.optionalKey(MountOptions),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The password of the user who can mount the share and has the permissions to access files and folders in the SMB share.",
    }).check(Schema.isMaxCodePoints(104), resourcePattern_8),
  ),
  ServerHostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the SMB server. This value is the IP address or Domain Name Service (DNS) name of the SMB server.",
    }).check(Schema.isMaxCodePoints(255), resourcePattern_9),
  ),
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subdirectory in the SMB file system that is used to read data from the SMB source location or write data to the SMB destination",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_10),
  ),
  User: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user who can mount the share, has the permissions to access files and folders in the SMB share.",
    }).check(Schema.isMaxCodePoints(104), resourcePattern_11),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  AuthenticationType: Schema.optionalKey(
    Schema.Literals(["NTLM", "KERBEROS"]).annotate({
      description:
        "The authentication mode used to determine identity of user.",
    }),
  ),
  DnsIpAddresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(7),
        Schema.isMaxCodePoints(15),
        resourcePattern_12,
      ),
    )
      .annotate({
        description:
          "Specifies the IPv4 addresses for the DNS servers that your SMB file server belongs to. This parameter applies only if AuthenticationType is set to KERBEROS. If you have multiple domains in your environment, configuring this parameter makes sure that DataSync connects to the right SMB file server.",
      })
      .check(Schema.isMaxLength(2)),
  ),
  KerberosPrincipal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies a service principal name (SPN), which is an identity in your Kerberos realm that has permission to access the files, folders, and file metadata in your SMB file server. SPNs are case sensitive and must include a prepended cifs/. For example, an SPN might look like cifs/kerberosuser@EXAMPLE.COM. Your task execution will fail if the SPN that you provide for this parameter doesn't match exactly what's in your keytab or krb5.conf files.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_13,
    ),
  ),
  KerberosKeytab: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Base64 string representation of the Keytab file. Specifies your Kerberos key table (keytab) file, which includes mappings between your service principal name (SPN) and encryption keys. To avoid task execution errors, make sure that the SPN in the keytab file matches exactly what you specify for KerberosPrincipal and in your krb5.conf file.",
    }).check(Schema.isMaxCodePoints(87384)),
  ),
  KerberosKrb5Conf: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The string representation of the Krb5Conf file, or the presigned URL to access the Krb5.conf file within an S3 bucket. Specifies a Kerberos configuration file (krb5.conf) that defines your Kerberos realm configuration. To avoid task execution errors, make sure that the service principal name (SPN) in the krb5.conf file matches exactly what you specify for KerberosPrincipal and in your keytab file.",
    }).check(Schema.isMaxCodePoints(174764)),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

const ManagedSecretConfig = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description: "Specifies the ARN for an AWS Secrets Manager secret.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
}).annotate({
  description:
    "Specifies configuration information for a DataSync-managed secret, such as a password or set of credentials that DataSync uses to access a specific transfer location. DataSync uses the default AWS-managed KMS key to encrypt this secret in AWS Secrets Manager.",
  identifier: "ManagedSecretConfig",
});

export type AWSLocationSMBProps = typeof AWSLocationSMBPropsSchema.Type;

export const AWSLocationSMBResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "datasync",
    resource: "locationsmb",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/LocationArn"],
  },
);

export const AWSLocationSMBPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLocationSMBResourceSchema,
);

export type AWSLocationSMBOutputs = typeof AWSLocationSMBOutputsSchema.Type;

export const AWSLocationSMBOutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the SMB location that is created.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_14),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the SMB location that was described.",
    }).check(Schema.isMaxCodePoints(4356), resourcePattern_15),
  ),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
});

export type AWSLocationSMBRequest = typeof AWSLocationSMBRequestSchema.Type;

export const AWSLocationSMBRequestSchema = ResourceInputProperties;

/**
 * The AWSLocationSMBResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationSMBResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("locationsmb"),
});

/**
 * The AWSLocationSMBResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationSMBResource<
  Props = AWSLocationSMBProps,
> extends ResourceDeclaration<
  typeof AWSLocationSMBResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(AWSLocationSMBOutputsSchema.fields.LocationArn),
    );
  }
  /**
   * The LocationUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationUri() {
    return this.readOutput(
      "LocationUri",
      Schema.requiredKey(AWSLocationSMBOutputsSchema.fields.LocationUri),
    );
  }
  /**
   * The ManagedSecretConfig getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagedSecretConfig() {
    return this.readOutput(
      "ManagedSecretConfig",
      Schema.requiredKey(
        AWSLocationSMBOutputsSchema.fields.ManagedSecretConfig,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocationSMBOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLocationSMBOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLocationSMBDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationSMBDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationSMBResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationSMBResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationSMBResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationSMBResource(fields);
}

/**
 * The AWSLocationSMB function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocationSMB = Effect.fn("AWSLocationSMB")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLocationSMBProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLocationSMBPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLocationSMBResourceTypeSchema,
    {
      propsSchema: AWSLocationSMBPropsSchema,
      requestSchema: AWSLocationSMBRequestSchema,
      outputsSchema: AWSLocationSMBOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLocationSMBResource = createAWSLocationSMBDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
