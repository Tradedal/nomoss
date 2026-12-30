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
  new globalThis.RegExp("(^.+$)", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z-0-9]+:[0-9]{12}:secret:.*|)$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):kms:[a-z-0-9]+:[0-9]{12}:key\\/.*|)$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*|)$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^https:\\/\\/[A-Za-z0-9]((.|-+)?[A-Za-z0-9]){0,252}\\/[a-z0-9](-?[a-z0-9]){2,62}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}\\p{C}]*$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^(azure-blob):\\/\\/[a-zA-Z0-9./\\-]+$", "u"),
);

const AzureBlobSasConfiguration = Schema.Struct({
  AzureBlobSasToken: Schema.String.annotate({
    description:
      "Specifies the shared access signature (SAS) token, which indicates the permissions DataSync needs to access your Azure Blob Storage container.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
}).annotate({
  description:
    "Specifies the shared access signature (SAS) that DataSync uses to access your Azure Blob Storage container.",
  identifier: "AzureBlobSasConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description: "The value for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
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
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_4),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the ARN for the customer-managed AWS KMS key used to encrypt the secret specified for SecretArn. DataSync provides this key to AWS Secrets Manager.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_5),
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
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_4),
  SecretAccessRoleArn: Schema.String.annotate({
    description:
      "Specifies the ARN for the AWS Identity and Access Management role that DataSync uses to access the secret specified for SecretArn.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_6),
}).annotate({
  description:
    "Specifies configuration information for a customer-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location, and an IAM role that DataSync can assume and access the customer-managed secret.",
  identifier: "CustomSecretConfig",
});

const ResourceInputProperties = Schema.Struct({
  AgentArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_7),
    )
      .annotate({
        description:
          "Specifies the Amazon Resource Name (ARN) of the DataSync agent that can connect with your Azure Blob Storage container. If you are setting up an agentless cross-cloud transfer, you do not need to specify a value for this parameter.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(8)),
  ),
  AzureBlobAuthenticationType: Schema.Literals(["SAS", "NONE"]).annotate({
    description:
      "The specific authentication type that you want DataSync to use to access your Azure Blob Container.",
  }),
  AzureBlobSasConfiguration: Schema.optionalKey(AzureBlobSasConfiguration),
  AzureBlobContainerUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the Azure Blob container that was described.",
    }).check(Schema.isMaxCodePoints(325), resourcePattern_8),
  ),
  AzureBlobType: Schema.optionalKey(
    Schema.Literal("BLOCK").annotate({
      description:
        "Specifies a blob type for the objects you're transferring into your Azure Blob Storage container.",
    }),
  ),
  AzureAccessTier: Schema.optionalKey(
    Schema.Literals(["HOT", "COOL", "ARCHIVE"]).annotate({
      description:
        "Specifies an access tier for the objects you're transferring into your Azure Blob Storage container.",
    }),
  ),
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subdirectory in the Azure Blob Container that is used to read data from the Azure Blob Source Location.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_9),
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
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_4),
}).annotate({
  description:
    "Specifies configuration information for a DataSync-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location. DataSync uses the default AWS-managed KMS key to encrypt this secret in AWS Secrets Manager.",
  identifier: "ManagedSecretConfig",
});

export type AWSLocationAzureBlobProps =
  typeof AWSLocationAzureBlobPropsSchema.Type;

export const AWSLocationAzureBlobResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datasync",
    resource: "locationazureblob",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AzureBlobContainerUrl"]],
    },
    primaryIdentifier: ["/properties/LocationArn"],
  });

export const AWSLocationAzureBlobPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLocationAzureBlobResourceSchema,
);

export type AWSLocationAzureBlobOutputs =
  typeof AWSLocationAzureBlobOutputsSchema.Type;

export const AWSLocationAzureBlobOutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Azure Blob Location that is created.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_10),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the Azure Blob Location that was described.",
    }).check(Schema.isMaxCodePoints(4356), resourcePattern_11),
  ),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
});

export type AWSLocationAzureBlobRequest =
  typeof AWSLocationAzureBlobRequestSchema.Type;

export const AWSLocationAzureBlobRequestSchema = ResourceInputProperties;

/**
 * The AWSLocationAzureBlobResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationAzureBlobResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("locationazureblob"),
});

/**
 * The AWSLocationAzureBlobResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationAzureBlobResource<
  Props = AWSLocationAzureBlobProps,
> extends ResourceDeclaration<
  typeof AWSLocationAzureBlobResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(AWSLocationAzureBlobOutputsSchema.fields.LocationArn),
    );
  }
  /**
   * The LocationUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationUri() {
    return this.readOutput(
      "LocationUri",
      Schema.requiredKey(AWSLocationAzureBlobOutputsSchema.fields.LocationUri),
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
        AWSLocationAzureBlobOutputsSchema.fields.ManagedSecretConfig,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocationAzureBlobOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLocationAzureBlobOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLocationAzureBlobDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationAzureBlobDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationAzureBlobResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationAzureBlobResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationAzureBlobResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationAzureBlobResource(fields);
}

/**
 * The AWSLocationAzureBlob function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocationAzureBlob = Effect.fn("AWSLocationAzureBlob")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLocationAzureBlobProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLocationAzureBlobPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLocationAzureBlobResourceTypeSchema,
      {
        propsSchema: AWSLocationAzureBlobPropsSchema,
        requestSchema: AWSLocationAzureBlobRequestSchema,
        outputsSchema: AWSLocationAzureBlobOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLocationAzureBlobResource =
      createAWSLocationAzureBlobDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
