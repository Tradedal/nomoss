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
    "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z-0-9]+:[0-9]{12}:secret:.*|)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):kms:[a-z-0-9]+:[0-9]{12}:key\\/.*|)$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*|)$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^kms:\\/\\/http[s]?@(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9]))*:[0-9]{1,5}\\/kms$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[_.A-Za-z0-9][-_.A-Za-z0-9]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^(efs|nfs|s3|smb|fsxw|hdfs):\\/\\/[a-zA-Z0-9.:/\\-]+$",
    "u",
  ),
);

const NameNode = Schema.Struct({
  Hostname: Schema.String.annotate({
    description:
      "The DNS name or IP address of the Name Node in the customer's on premises HDFS cluster.",
  }).check(Schema.isMaxCodePoints(255), resourcePattern_1),
  Port: Schema.Number.annotate({
    description:
      "The port on which the Name Node is listening on for client requests.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65536),
  ),
}).annotate({
  description: "HDFS Name Node IP and port information.",
  identifier: "NameNode",
});

const QopConfiguration = Schema.Struct({
  RpcProtection: Schema.optionalKey(
    Schema.Literals([
      "AUTHENTICATION",
      "INTEGRITY",
      "PRIVACY",
      "DISABLED",
    ]).annotate({ description: "Configuration for RPC Protection." }),
  ),
  DataTransferProtection: Schema.optionalKey(
    Schema.Literals([
      "AUTHENTICATION",
      "INTEGRITY",
      "PRIVACY",
      "DISABLED",
    ]).annotate({ description: "Configuration for Data Transfer Protection." }),
  ),
}).annotate({
  description:
    "Configuration information for RPC Protection and Data Transfer Protection. These parameters can be set to AUTHENTICATION, INTEGRITY, or PRIVACY. The default value is PRIVACY.",
  identifier: "QopConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const CmkSecretConfig = Schema.Struct({
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the ARN for an AWS Secrets Manager secret, managed by DataSync.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_2),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the ARN for the customer-managed AWS KMS key used to encrypt the secret specified for SecretArn. DataSync provides this key to AWS Secrets Manager.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  ),
}).annotate({
  description:
    "Specifies configuration information for a DataSync-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location, and a customer-managed AWS KMS key.",
  identifier: "CmkSecretConfig",
});

const CustomSecretConfig = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description:
      "Specifies the ARN for a customer created AWS Secrets Manager secret.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_2),
  SecretAccessRoleArn: Schema.String.annotate({
    description:
      "Specifies the ARN for the AWS Identity and Access Management role that DataSync uses to access the secret specified for SecretArn.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_4),
}).annotate({
  description:
    "Specifies configuration information for a customer-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location, and an IAM role that DataSync can assume and access the customer-managed secret.",
  identifier: "CustomSecretConfig",
});

const ResourceInputProperties = Schema.Struct({
  NameNodes: Schema.Array(NameNode)
    .annotate({ description: "An array of Name Node(s) of the HDFS location." })
    .check(Schema.isMinLength(1)),
  BlockSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Size of chunks (blocks) in bytes that the data is divided into when stored in the HDFS cluster.",
      format: "int64",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1048576),
      Schema.isLessThanOrEqualTo(1073741824),
    ),
  ),
  ReplicationFactor: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Number of copies of each block that exists inside the HDFS cluster.",
      format: "int64",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(512),
    ),
  ),
  KmsKeyProviderUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier for the Key Management Server where the encryption keys that encrypt data inside HDFS clusters are stored.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_5,
    ),
  ),
  QopConfiguration: Schema.optionalKey(QopConfiguration),
  AuthenticationType: Schema.Literals(["SIMPLE", "KERBEROS"]).annotate({
    description: "The authentication mode used to determine identity of user.",
  }),
  SimpleUser: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user name that has read and write permissions on the specified HDFS cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_6,
    ),
  ),
  KerberosPrincipal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identity, or principal, to which Kerberos can assign tickets.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_7,
    ),
  ),
  KerberosKeytab: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Base64 string representation of the Keytab file.",
    }).check(Schema.isMaxCodePoints(87384)),
  ),
  KerberosKrb5Conf: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The string representation of the Krb5Conf file, or the presigned URL to access the Krb5.conf file within an S3 bucket.",
    }).check(Schema.isMaxCodePoints(174764)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  AgentArns: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_8),
  )
    .annotate({
      description: "ARN(s) of the agent(s) to use for an HDFS location.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(8)),
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subdirectory in HDFS that is used to read data from the HDFS source location or write data to the HDFS destination.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_9),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

const ManagedSecretConfig = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description: "Specifies the ARN for an AWS Secrets Manager secret.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_2),
}).annotate({
  description:
    "Specifies configuration information for a DataSync-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location. DataSync uses the default AWS-managed KMS key to encrypt this secret in AWS Secrets Manager.",
  identifier: "ManagedSecretConfig",
});

export type AWSLocationHDFSProps = typeof AWSLocationHDFSPropsSchema.Type;

export const AWSLocationHDFSResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datasync",
    resource: "locationhdfs",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/LocationArn"],
  });

export const AWSLocationHDFSPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLocationHDFSResourceSchema,
);

export type AWSLocationHDFSOutputs = typeof AWSLocationHDFSOutputsSchema.Type;

export const AWSLocationHDFSOutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the HDFS location.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_10),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the HDFS location that was described.",
    }).check(Schema.isMaxCodePoints(4356), resourcePattern_11),
  ),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
});

export type AWSLocationHDFSRequest = typeof AWSLocationHDFSRequestSchema.Type;

export const AWSLocationHDFSRequestSchema = ResourceInputProperties;

/**
 * The AWSLocationHDFSResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationHDFSResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("locationhdfs"),
});

/**
 * The AWSLocationHDFSResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationHDFSResource<
  Props = AWSLocationHDFSProps,
> extends ResourceDeclaration<
  typeof AWSLocationHDFSResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(AWSLocationHDFSOutputsSchema.fields.LocationArn),
    );
  }
  /**
   * The LocationUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationUri() {
    return this.readOutput(
      "LocationUri",
      Schema.requiredKey(AWSLocationHDFSOutputsSchema.fields.LocationUri),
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
        AWSLocationHDFSOutputsSchema.fields.ManagedSecretConfig,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocationHDFSOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLocationHDFSOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLocationHDFSDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationHDFSDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationHDFSResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationHDFSResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationHDFSResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationHDFSResource(fields);
}

/**
 * The AWSLocationHDFS function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocationHDFS = Effect.fn("AWSLocationHDFS")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLocationHDFSProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLocationHDFSPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLocationHDFSResourceTypeSchema,
    {
      propsSchema: AWSLocationHDFSPropsSchema,
      requestSchema: AWSLocationHDFSRequestSchema,
      outputsSchema: AWSLocationHDFSOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLocationHDFSResource = createAWSLocationHDFSDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
