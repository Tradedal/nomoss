// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z._*-]{1,128}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?=.{2,256}$)([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*)$",
    "u",
  ),
);

const EmptyOnDelete = Schema.Boolean.annotate({
  description:
    "If true, deleting the repository force deletes the contents of the repository. Without a force delete, you can only delete empty repositories.",
  identifier: "EmptyOnDelete",
});

const LifecyclePolicyText = Schema.String.annotate({
  description: "The JSON repository policy text to apply to the repository.",
}).check(
  Schema.isMinCodePoints(100),
  Schema.isMaxCodePoints(30720).annotate({
    expected: "a string with at most 30720 code points",
    identifier: "LifecyclePolicyText",
  }),
);

const RegistryId = Schema.String.annotate({
  description:
    "The AWS account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed. ",
}).check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[0-9]{12}$",
    identifier: "RegistryId",
  }),
);

const LifecyclePolicy = Schema.Struct({
  LifecyclePolicyText: Schema.optionalKey(LifecyclePolicyText),
  RegistryId: Schema.optionalKey(RegistryId),
}).annotate({
  description:
    "The ``LifecyclePolicy`` property type specifies a lifecycle policy. For information about lifecycle policy syntax, see [Lifecycle policy template](https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html) in the *Amazon ECR User Guide*.",
  identifier: "LifecyclePolicy",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "One part of a key-value pair that make up a tag. A ``key`` is a general label that acts like a category for more specific tag values.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "A ``value`` acts as a descriptor within a tag category (key).",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description:
    "The metadata to apply to a resource to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const ResourceInputAlternatives = Schema.Literals([
  "MUTABLE",
  "IMMUTABLE",
  "MUTABLE_WITH_EXCLUSION",
  "IMMUTABLE_WITH_EXCLUSION",
]).annotate({
  description:
    "The tag mutability setting for the repository. If this parameter is omitted, the default setting of ``MUTABLE`` will be used which will allow image tags to be overwritten. If ``IMMUTABLE`` is specified, all image tags within the repository will be immutable which will prevent them from being overwritten.",
});

const ImageTagMutabilityExclusionFilterType = Schema.Literal(
  "WILDCARD",
).annotate({
  description:
    "Specifies the type of filter to use for excluding image tags from the repository's mutability setting.",
  identifier: "ImageTagMutabilityExclusionFilterType",
});

const ImageTagMutabilityExclusionFilterValue = Schema.String.annotate({
  description: "The value to use when filtering image tags.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[0-9a-zA-Z._*-]{1,128}",
    identifier: "ImageTagMutabilityExclusionFilterValue",
  }),
);

const ImageTagMutabilityExclusionFilter = Schema.Struct({
  ImageTagMutabilityExclusionFilterType: ImageTagMutabilityExclusionFilterType,
  ImageTagMutabilityExclusionFilterValue:
    ImageTagMutabilityExclusionFilterValue,
}).annotate({
  description:
    "A filter that specifies which image tags should be excluded from the repository's image tag mutability setting.",
  identifier: "ImageTagMutabilityExclusionFilter",
});

const ResourceInputItems_1 = Schema.Array(ImageTagMutabilityExclusionFilter)
  .annotate({
    description:
      "A list of filters that specify which image tags are excluded from the repository's image tag mutability setting.",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(5));

const ScanOnPush = Schema.Boolean.annotate({
  description:
    "The setting that determines whether images are scanned after being pushed to a repository.",
  identifier: "ScanOnPush",
});

const ImageScanningConfiguration = Schema.Struct({
  ScanOnPush: Schema.optionalKey(ScanOnPush),
}).annotate({
  description: "The image scanning configuration for a repository.",
  identifier: "ImageScanningConfiguration",
});

const EncryptionType = Schema.Literals(["AES256", "KMS", "KMS_DSSE"]).annotate({
  description: "The encryption type to use.",
  identifier: "EncryptionType",
});

const KmsKey = Schema.String.annotate({
  description:
    "If you use the KMS or KMS_DSSE encryption type, specify the CMK to use for encryption. The alias, key ID, or full ARN of the CMK can be specified. The key must exist in the same Region as the repository. If no key is specified, the default AWS managed CMK for Amazon ECR will be used.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "KmsKey",
  }),
);

const EncryptionConfiguration = Schema.Struct({
  EncryptionType: EncryptionType,
  KmsKey: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kms"),
            resource: Schema.Literal("key"),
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
      KmsKey,
    ]),
  ),
}).annotate({
  description:
    "The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.\n By default, when no encryption configuration is set or the ``AES256`` encryption type is used, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts your data at rest using an AES256 encryption algorithm. This does not require any action on your part.\n For more control over the encryption of the contents of your repository, you can use server-side encryption with KMSlong key stored in KMSlong (KMS) to encrypt your images. For more information, see [Amazon ECR encryption at rest](https://docs.aws.amazon.com/AmazonECR/latest/userguide/encryption-at-rest.html) in the *Amazon Elastic Container Registry User Guide*.",
  identifier: "EncryptionConfiguration",
});

const EncryptionConfiguration_1 = Schema.Struct({
  EncryptionType: EncryptionType,
  KmsKey: Schema.optionalKey(KmsKey),
}).annotate({
  description:
    "The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.\n By default, when no encryption configuration is set or the ``AES256`` encryption type is used, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts your data at rest using an AES256 encryption algorithm. This does not require any action on your part.\n For more control over the encryption of the contents of your repository, you can use server-side encryption with KMSlong key stored in KMSlong (KMS) to encrypt your images. For more information, see [Amazon ECR encryption at rest](https://docs.aws.amazon.com/AmazonECR/latest/userguide/encryption-at-rest.html) in the *Amazon Elastic Container Registry User Guide*.",
  identifier: "EncryptionConfiguration_1",
});

export type AWSRepositoryProps = typeof AWSRepositoryPropsSchema.Type;

export const AWSRepositoryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ecr",
  resource: "repository",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["RepositoryName"],
      ["EncryptionConfiguration"],
      ["EncryptionConfiguration", "EncryptionType"],
      ["EncryptionConfiguration", "KmsKey"],
    ],
  },
  primaryIdentifier: ["/properties/RepositoryName"],
});

export const AWSRepositoryPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EmptyOnDelete: Schema.optionalKey(EmptyOnDelete),
    LifecyclePolicy: Schema.optionalKey(LifecyclePolicy),
    RepositoryName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name to use for the repository. The repository name may be specified on its own (such as ``nginx-web-app``) or it can be prepended with a namespace to group the repository into a category (such as ``project-a/nginx-web-app``). If you don't specify a name, CFNlong generates a unique physical ID and uses that ID for the repository name. For more information, see [Name type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n The repository name must start with a letter and can only contain lowercase letters, numbers, hyphens, underscores, and forward slashes.\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
      }).check(
        Schema.isMinCodePoints(2),
        Schema.isMaxCodePoints(256),
        resourcePattern_3,
      ),
    ),
    RepositoryPolicyText: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({
        description:
          "The JSON repository policy text to apply to the repository. For more information, see [Amazon ECR repository policies](https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html) in the *Amazon Elastic Container Registry User Guide*.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    ImageTagMutability: Schema.optionalKey(ResourceInputAlternatives),
    ImageTagMutabilityExclusionFilters:
      Schema.optionalKey(ResourceInputItems_1),
    ImageScanningConfiguration: Schema.optionalKey(ImageScanningConfiguration),
    EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  }),
  AWSRepositoryResourceSchema,
);

export type AWSRepositoryOutputs = typeof AWSRepositoryOutputsSchema.Type;

export const AWSRepositoryOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RepositoryUri: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RepositoryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name to use for the repository. The repository name may be specified on its own (such as ``nginx-web-app``) or it can be prepended with a namespace to group the repository into a category (such as ``project-a/nginx-web-app``). If you don't specify a name, CFNlong generates a unique physical ID and uses that ID for the repository name. For more information, see [Name type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n The repository name must start with a letter and can only contain lowercase letters, numbers, hyphens, underscores, and forward slashes.\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
});

export type AWSRepositoryRequest = typeof AWSRepositoryRequestSchema.Type;

export const AWSRepositoryRequestSchema = Schema.Struct({
  EmptyOnDelete: Schema.optionalKey(EmptyOnDelete),
  LifecyclePolicy: Schema.optionalKey(LifecyclePolicy),
  RepositoryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name to use for the repository. The repository name may be specified on its own (such as ``nginx-web-app``) or it can be prepended with a namespace to group the repository into a category (such as ``project-a/nginx-web-app``). If you don't specify a name, CFNlong generates a unique physical ID and uses that ID for the repository name. For more information, see [Name type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n The repository name must start with a letter and can only contain lowercase letters, numbers, hyphens, underscores, and forward slashes.\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  RepositoryPolicyText: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]).annotate({
      description:
        "The JSON repository policy text to apply to the repository. For more information, see [Amazon ECR repository policies](https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html) in the *Amazon Elastic Container Registry User Guide*.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  ImageTagMutability: Schema.optionalKey(ResourceInputAlternatives),
  ImageTagMutabilityExclusionFilters: Schema.optionalKey(ResourceInputItems_1),
  ImageScanningConfiguration: Schema.optionalKey(ImageScanningConfiguration),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_1),
});

export const AWSRepositoryResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ecr"),
  resource: Schema.Literal("repository"),
});

/**
 * The AWSRepositoryResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRepositoryResource<
  Props = AWSRepositoryProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ecr";
  readonly resource: "repository";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ecr",
        resource: "repository",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSRepositoryOutputs>["Arn"] {
    const value: Required<AWSRepositoryOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSRepositoryOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The RepositoryUri getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RepositoryUri(): Required<AWSRepositoryOutputs>["RepositoryUri"] {
    const value: Required<AWSRepositoryOutputs>["RepositoryUri"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RepositoryUri",
        Schema.requiredKey(AWSRepositoryOutputsSchema.fields.RepositoryUri),
      );
    return value;
  }
  /**
   * The RepositoryName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RepositoryName(): Required<AWSRepositoryOutputs>["RepositoryName"] {
    const value: Required<AWSRepositoryOutputs>["RepositoryName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RepositoryName",
        Schema.requiredKey(AWSRepositoryOutputsSchema.fields.RepositoryName),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSRepositoryOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRepositoryOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRepositoryDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRepositoryDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRepositoryResource<Props> {
  const resource: AWSRepositoryResource<Props> =
    new AWSRepositoryResource<Props>(key, props, binding);
  return resource;
}

export const AWSRepository = Effect.fn("AWSRepository")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSRepositoryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRepositoryPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSRepositoryResourceTypeSchema, {
    propsSchema: AWSRepositoryPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSRepositoryRequestSchema,
    outputsSchema: AWSRepositoryOutputsSchema,
    props,
  });
  const resource: AWSRepositoryResource = createAWSRepositoryDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
