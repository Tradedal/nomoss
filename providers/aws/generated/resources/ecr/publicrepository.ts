// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?=.{2,256}$)((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)$",
    "u",
  ),
);

const RepositoryDescription = Schema.String.annotate({
  description: "The description of the public repository.",
}).check(
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "RepositoryDescription",
  }),
);

const Architecture = Schema.String.annotate({
  description: "The name of the architecture.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(50).annotate({
    expected: "a string with at most 50 code points",
    identifier: "Architecture",
  }),
);

const ArchitectureList = Schema.Array(Architecture)
  .annotate({
    description:
      "Select the system architectures that the images in your repository are compatible with.",
  })
  .check(
    Schema.isMaxLength(50),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "ArchitectureList",
    }),
  );

const OperatingSystem = Schema.String.annotate({
  description: "The name of the operating system.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(50).annotate({
    expected: "a string with at most 50 code points",
    identifier: "OperatingSystem",
  }),
);

const OperatingSystemList = Schema.Array(OperatingSystem)
  .annotate({
    description:
      "Select the operating systems that the images in your repository are compatible with.",
  })
  .check(
    Schema.isMaxLength(50),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "OperatingSystemList",
    }),
  );

const AboutText = Schema.String.annotate({
  description:
    "Provide a detailed description of the repository. Identify what is included in the repository, any licensing details, or other relevant information.",
}).check(
  Schema.isMaxCodePoints(10240).annotate({
    expected: "a string with at most 10240 code points",
    identifier: "AboutText",
  }),
);

const UsageText = Schema.String.annotate({
  description:
    "Provide detailed information about how to use the images in the repository. This provides context, support information, and additional usage details for users of the repository.",
}).check(
  Schema.isMaxCodePoints(10240).annotate({
    expected: "a string with at most 10240 code points",
    identifier: "UsageText",
  }),
);

const ResourceInputProperties = Schema.Struct({
  RepositoryDescription: Schema.optionalKey(RepositoryDescription),
  Architectures: Schema.optionalKey(ArchitectureList),
  OperatingSystems: Schema.optionalKey(OperatingSystemList),
  AboutText: Schema.optionalKey(AboutText),
  UsageText: Schema.optionalKey(UsageText),
}).annotate({
  description:
    "The details about the repository that are publicly visible in the Amazon ECR Public Gallery. For more information, see [Amazon ECR Public repository catalog data](https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-catalog-data.html) in the *Amazon ECR Public User Guide*.",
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

export type AWSPublicRepositoryProps =
  typeof AWSPublicRepositoryPropsSchema.Type;

export const AWSPublicRepositoryResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecr",
    resource: "publicrepository",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RepositoryName"]],
    },
    primaryIdentifier: ["/properties/RepositoryName"],
  });

export const AWSPublicRepositoryPropsSchema = annotateResourceSchema(
  Schema.Struct({
    RepositoryName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name to use for the public repository. The repository name may be specified on its own (such as ``nginx-web-app``) or it can be prepended with a namespace to group the repository into a category (such as ``project-a/nginx-web-app``). If you don't specify a name, CFNlong generates a unique physical ID and uses that ID for the repository name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
      }).check(
        Schema.isMinCodePoints(2),
        Schema.isMaxCodePoints(256),
        resourcePattern_1,
      ),
    ),
    RepositoryPolicyText: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({
        description:
          "The JSON repository policy text to apply to the public repository. For more information, see [Amazon ECR Public repository policies](https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policies.html) in the *Amazon ECR Public User Guide*.",
      }),
    ),
    RepositoryCatalogData: Schema.optionalKey(ResourceInputProperties),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSPublicRepositoryResourceSchema,
);

export type AWSPublicRepositoryOutputs =
  typeof AWSPublicRepositoryOutputsSchema.Type;

export const AWSPublicRepositoryOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RepositoryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name to use for the public repository. The repository name may be specified on its own (such as ``nginx-web-app``) or it can be prepended with a namespace to group the repository into a category (such as ``project-a/nginx-web-app``). If you don't specify a name, CFNlong generates a unique physical ID and uses that ID for the repository name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
});

export type AWSPublicRepositoryRequest =
  typeof AWSPublicRepositoryRequestSchema.Type;

export const AWSPublicRepositoryRequestSchema = Schema.Struct({
  RepositoryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name to use for the public repository. The repository name may be specified on its own (such as ``nginx-web-app``) or it can be prepended with a namespace to group the repository into a category (such as ``project-a/nginx-web-app``). If you don't specify a name, CFNlong generates a unique physical ID and uses that ID for the repository name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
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
        "The JSON repository policy text to apply to the public repository. For more information, see [Amazon ECR Public repository policies](https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policies.html) in the *Amazon ECR Public User Guide*.",
    }),
  ),
  RepositoryCatalogData: Schema.optionalKey(ResourceInputProperties),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSPublicRepositoryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPublicRepositoryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecr"),
  resource: Schema.tag("publicrepository"),
});

/**
 * The AWSPublicRepositoryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPublicRepositoryResource<
  Props = AWSPublicRepositoryProps,
> extends ResourceDeclaration<
  typeof AWSPublicRepositoryResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPublicRepositoryOutputsSchema.fields.Arn),
    );
  }
  /**
   * The RepositoryName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RepositoryName() {
    return this.readOutput(
      "RepositoryName",
      Schema.requiredKey(
        AWSPublicRepositoryOutputsSchema.fields.RepositoryName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPublicRepositoryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPublicRepositoryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPublicRepositoryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPublicRepositoryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPublicRepositoryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPublicRepositoryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPublicRepositoryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPublicRepositoryResource(fields);
}

/**
 * The AWSPublicRepository function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPublicRepository = Effect.fn("AWSPublicRepository")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPublicRepositoryProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPublicRepositoryPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPublicRepositoryResourceTypeSchema,
      {
        propsSchema: AWSPublicRepositoryPropsSchema,
        requestSchema: AWSPublicRepositoryRequestSchema,
        outputsSchema: AWSPublicRepositoryOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPublicRepositoryResource =
      createAWSPublicRepositoryDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
