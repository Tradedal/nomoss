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

const resourcePattern_6 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^(efs|nfs|s3|smb|fsxw|object-storage):\\/\\/[a-zA-Z0-9./\\-]+$",
    "u",
  ),
);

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
    "Specifies configuration information for a DataSync-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location, and a customer-managed AWS KMS key.",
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
    "Specifies configuration information for a customer-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location, and an IAM role that DataSync can assume and access the customer-managed secret.",
  identifier: "CustomSecretConfig",
});

const ResourceInputProperties = Schema.Struct({
  AccessKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The access key is used if credentials are required to access the self-managed object storage server.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_6,
    ),
  ),
  AgentArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_7),
    )
      .annotate({
        description:
          "Specifies the Amazon Resource Names (ARNs) of the DataSync agents that can connect with your object storage system. If you are setting up an agentless cross-cloud transfer, you do not need to specify a value for this parameter.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(8)),
  ),
  BucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the bucket on the self-managed object storage server.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_8,
    ),
  ),
  SecretKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The secret key is used if credentials are required to access the self-managed object storage server.",
    }).check(
      Schema.isMinCodePoints(8),
      Schema.isMaxCodePoints(200),
      resourcePattern_6,
    ),
  ),
  ServerCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "X.509 PEM content containing a certificate authority or chain to trust.",
    }).check(Schema.isMaxCodePoints(32768)),
  ),
  ServerHostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the self-managed object storage server. This value is the IP address or Domain Name Service (DNS) name of the object storage server.",
    }).check(Schema.isMaxCodePoints(255), resourcePattern_9),
  ),
  ServerPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port that your self-managed server accepts inbound network traffic on.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65536),
    ),
  ),
  ServerProtocol: Schema.optionalKey(
    Schema.Literals(["HTTPS", "HTTP"]).annotate({
      description:
        "The protocol that the object storage server uses to communicate.",
    }),
  ),
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subdirectory in the self-managed object storage server that is used to read data from.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_10),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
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
    "Specifies configuration information for a DataSync-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location. DataSync uses the default AWS-managed KMS key to encrypt this secret in AWS Secrets Manager.",
  identifier: "ManagedSecretConfig",
});

export type AWSLocationObjectStorageProps =
  typeof AWSLocationObjectStoragePropsSchema.Type;

export const AWSLocationObjectStorageResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datasync",
    resource: "locationobjectstorage",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["BucketName"]],
    },
    primaryIdentifier: ["/properties/LocationArn"],
  });

export const AWSLocationObjectStoragePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLocationObjectStorageResourceSchema,
);

export type AWSLocationObjectStorageOutputs =
  typeof AWSLocationObjectStorageOutputsSchema.Type;

export const AWSLocationObjectStorageOutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the location that is created.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_11),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the object storage location that was described.",
    }).check(Schema.isMaxCodePoints(4356), resourcePattern_12),
  ),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
});

export type AWSLocationObjectStorageRequest =
  typeof AWSLocationObjectStorageRequestSchema.Type;

export const AWSLocationObjectStorageRequestSchema = ResourceInputProperties;

/**
 * The AWSLocationObjectStorageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationObjectStorageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("locationobjectstorage"),
});

/**
 * The AWSLocationObjectStorageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationObjectStorageResource<
  Props = AWSLocationObjectStorageProps,
> extends ResourceDeclaration<
  typeof AWSLocationObjectStorageResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(
        AWSLocationObjectStorageOutputsSchema.fields.LocationArn,
      ),
    );
  }
  /**
   * The LocationUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationUri() {
    return this.readOutput(
      "LocationUri",
      Schema.requiredKey(
        AWSLocationObjectStorageOutputsSchema.fields.LocationUri,
      ),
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
        AWSLocationObjectStorageOutputsSchema.fields.ManagedSecretConfig,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSLocationObjectStorageOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLocationObjectStorageOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLocationObjectStorageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationObjectStorageDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationObjectStorageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationObjectStorageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationObjectStorageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationObjectStorageResource(fields);
}

/**
 * The AWSLocationObjectStorage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocationObjectStorage = Effect.fn("AWSLocationObjectStorage")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLocationObjectStorageProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSLocationObjectStoragePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLocationObjectStorageResourceTypeSchema,
      {
        propsSchema: AWSLocationObjectStoragePropsSchema,
        requestSchema: AWSLocationObjectStorageRequestSchema,
        outputsSchema: AWSLocationObjectStorageOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLocationObjectStorageResource =
      createAWSLocationObjectStorageDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
