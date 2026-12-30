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
  new globalThis.RegExp("^[0-9a-zA-Z._*-]{1,128}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:iam::[0-9]{12}:role\\/[A-Za-z0-9+=,-.@_]*$",
    "u",
  ),
);

const ImageTagMutabilityExclusionFilter = Schema.Struct({
  ImageTagMutabilityExclusionFilterType: Schema.Literal("WILDCARD").annotate({
    description: "",
  }),
  ImageTagMutabilityExclusionFilterValue: Schema.String.annotate({
    description: "",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
}).annotate({
  description:
    "A filter that specifies which image tags should be excluded from the repository's image tag mutability setting.",
  identifier: "ImageTagMutabilityExclusionFilter",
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
  KmsKey: Schema.optionalKey(KmsKey),
}).annotate({
  description:
    "The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.\n By default, when no encryption configuration is set or the ``AES256`` encryption type is used, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts your data at rest using an AES256 encryption algorithm. This does not require any action on your part.\n For more control over the encryption of the contents of your repository, you can use server-side encryption with KMSlong key stored in KMSlong (KMS) to encrypt your images. For more information, see [Amazon ECR encryption at rest](https://docs.aws.amazon.com/AmazonECR/latest/userguide/encryption-at-rest.html) in the *Amazon Elastic Container Registry User Guide*.",
  identifier: "EncryptionConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "One part of a key-value pair that make up a tag. A ``key`` is a general label that acts like a category for more specific tag values.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "A ``value`` acts as a descriptor within a tag category (key).",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "The metadata to apply to a resource to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.",
  identifier: "Tag",
});

const AppliedForItem = Schema.Literals([
  "REPLICATION",
  "PULL_THROUGH_CACHE",
  "CREATE_ON_PUSH",
]).annotate({
  description:
    "Enumerable Strings representing the repository creation scenarios that the template will apply towards.",
  identifier: "AppliedForItem",
});

const ResourceInputProperties = Schema.Struct({
  Prefix: Schema.String.annotate({
    description:
      "The repository namespace prefix associated with the repository creation template.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description associated with the repository creation template.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  ImageTagMutability: Schema.optionalKey(
    Schema.Literals([
      "MUTABLE",
      "IMMUTABLE",
      "IMMUTABLE_WITH_EXCLUSION",
      "MUTABLE_WITH_EXCLUSION",
    ]).annotate({
      description:
        "The tag mutability setting for the repository. If this parameter is omitted, the default setting of ``MUTABLE`` will be used which will allow image tags to be overwritten. If ``IMMUTABLE`` is specified, all image tags within the repository will be immutable which will prevent them from being overwritten.",
    }),
  ),
  ImageTagMutabilityExclusionFilters: Schema.optionalKey(
    Schema.Array(ImageTagMutabilityExclusionFilter)
      .annotate({
        description:
          "A list of filters that specify which image tags are excluded from the repository creation template's image tag mutability setting.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  ),
  RepositoryPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The repository policy to apply to repositories created using the template. A repository policy is a permissions policy associated with a repository to control access permissions.",
    }),
  ),
  LifecyclePolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The lifecycle policy to use for repositories created using the template.",
    }).check(Schema.isMinCodePoints(100), Schema.isMaxCodePoints(30720)),
  ),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  ResourceTags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The metadata to apply to the repository to help you categorize and organize. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  AppliedFor: Schema.Array(AppliedForItem)
    .annotate({
      description:
        "A list of enumerable Strings representing the repository creation scenarios that this template will apply towards. The supported scenarios are PULL_THROUGH_CACHE, REPLICATION, and CREATE_ON_PUSH",
    })
    .check(Schema.isUnique()),
  CustomRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the role to be assumed by Amazon ECR. Amazon ECR will assume your supplied role when the customRoleArn is specified. When this field isn't specified, Amazon ECR will use the service-linked role for the repository creation template.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  ),
});

export type AWSRepositoryCreationTemplateProps =
  typeof AWSRepositoryCreationTemplatePropsSchema.Type;

export const AWSRepositoryCreationTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecr",
    resource: "repositorycreationtemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Prefix"]],
    },
    primaryIdentifier: ["/properties/Prefix"],
  });

export const AWSRepositoryCreationTemplatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRepositoryCreationTemplateResourceSchema,
);

export type AWSRepositoryCreationTemplateOutputs =
  typeof AWSRepositoryCreationTemplateOutputsSchema.Type;

export const AWSRepositoryCreationTemplateOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  UpdatedAt: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Prefix: Schema.String.annotate({
    description:
      "The repository namespace prefix associated with the repository creation template.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
});

export type AWSRepositoryCreationTemplateRequest =
  typeof AWSRepositoryCreationTemplateRequestSchema.Type;

export const AWSRepositoryCreationTemplateRequestSchema =
  ResourceInputProperties;

/**
 * The AWSRepositoryCreationTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRepositoryCreationTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecr"),
  resource: Schema.tag("repositorycreationtemplate"),
});

/**
 * The AWSRepositoryCreationTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRepositoryCreationTemplateResource<
  Props = AWSRepositoryCreationTemplateProps,
> extends ResourceDeclaration<
  typeof AWSRepositoryCreationTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSRepositoryCreationTemplateOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(
        AWSRepositoryCreationTemplateOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The Prefix getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Prefix() {
    return this.readOutput(
      "Prefix",
      AWSRepositoryCreationTemplateOutputsSchema.fields.Prefix,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSRepositoryCreationTemplateOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSRepositoryCreationTemplateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRepositoryCreationTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRepositoryCreationTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSRepositoryCreationTemplateResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRepositoryCreationTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRepositoryCreationTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRepositoryCreationTemplateResource(fields);
}

/**
 * The AWSRepositoryCreationTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRepositoryCreationTemplate = Effect.fn(
  "AWSRepositoryCreationTemplate",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRepositoryCreationTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSRepositoryCreationTemplatePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRepositoryCreationTemplateResourceTypeSchema,
    {
      propsSchema: AWSRepositoryCreationTemplatePropsSchema,
      requestSchema: AWSRepositoryCreationTemplateRequestSchema,
      outputsSchema: AWSRepositoryCreationTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRepositoryCreationTemplateResource =
    createAWSRepositoryCreationTemplateDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
