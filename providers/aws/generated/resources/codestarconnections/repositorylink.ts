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
  new globalThis.RegExp("arn:(aws|aws-us-gov|aws-cn):.+:.+:[0-9]{12}:.+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-za-z0-9_\\.-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, , ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, , ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ConnectionArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the CodeStarConnection. The ARN is used as the connection reference when the connection is shared between AWS services.",
  }).check(resourcePattern_1),
  OwnerId: Schema.String.annotate({
    description: "the ID of the entity that owns the repository.",
  }).check(resourcePattern_2),
  RepositoryName: Schema.String.annotate({
    description: "The repository for which the link is being created.",
  }).check(resourcePattern_2),
  EncryptionKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the KMS key that the customer can optionally specify to use to encrypt RepositoryLink properties. If not specified, a default key will be used.",
    }).check(resourcePattern_1),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Specifies the tags applied to a RepositoryLink.",
    }),
  ),
});

export type AWSRepositoryLinkProps = typeof AWSRepositoryLinkPropsSchema.Type;

export const AWSRepositoryLinkResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "codestarconnections",
    resource: "repositorylink",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RepositoryName"], ["OwnerId"]],
    },
    primaryIdentifier: ["/properties/RepositoryLinkArn"],
  });

export const AWSRepositoryLinkPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRepositoryLinkResourceSchema,
);

export type AWSRepositoryLinkOutputs =
  typeof AWSRepositoryLinkOutputsSchema.Type;

export const AWSRepositoryLinkOutputsSchema = Schema.Struct({
  RepositoryLinkArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique Amazon Resource Name (ARN) to designate the repository link.",
    }).check(resourcePattern_1),
  ),
  RepositoryLinkId: Schema.optionalKey(
    Schema.String.annotate({
      description: "A UUID that uniquely identifies the RepositoryLink.",
    }).check(resourcePattern_3),
  ),
  ProviderType: Schema.optionalKey(
    Schema.Literals([
      "GitHub",
      "Bitbucket",
      "GitHubEnterprise",
      "GitLab",
      "GitLabSelfManaged",
    ]).annotate({
      description:
        "The name of the external provider where your third-party code repository is configured.",
    }),
  ),
});

export type AWSRepositoryLinkRequest =
  typeof AWSRepositoryLinkRequestSchema.Type;

export const AWSRepositoryLinkRequestSchema = ResourceInputProperties;

/**
 * The AWSRepositoryLinkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRepositoryLinkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codestarconnections"),
  resource: Schema.tag("repositorylink"),
});

/**
 * The AWSRepositoryLinkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRepositoryLinkResource<
  Props = AWSRepositoryLinkProps,
> extends ResourceDeclaration<
  typeof AWSRepositoryLinkResourceTypeSchema.Type,
  Props
> {
  /**
   * The RepositoryLinkArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RepositoryLinkArn() {
    return this.readOutput(
      "RepositoryLinkArn",
      Schema.requiredKey(
        AWSRepositoryLinkOutputsSchema.fields.RepositoryLinkArn,
      ),
    );
  }
  /**
   * The RepositoryLinkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RepositoryLinkId() {
    return this.readOutput(
      "RepositoryLinkId",
      Schema.requiredKey(
        AWSRepositoryLinkOutputsSchema.fields.RepositoryLinkId,
      ),
    );
  }
  /**
   * The ProviderType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProviderType() {
    return this.readOutput(
      "ProviderType",
      Schema.requiredKey(AWSRepositoryLinkOutputsSchema.fields.ProviderType),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRepositoryLinkOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRepositoryLinkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRepositoryLinkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRepositoryLinkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRepositoryLinkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRepositoryLinkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRepositoryLinkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRepositoryLinkResource(fields);
}

/**
 * The AWSRepositoryLink function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRepositoryLink = Effect.fn("AWSRepositoryLink")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRepositoryLinkProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRepositoryLinkPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRepositoryLinkResourceTypeSchema,
      {
        propsSchema: AWSRepositoryLinkPropsSchema,
        requestSchema: AWSRepositoryLinkRequestSchema,
        outputsSchema: AWSRepositoryLinkOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRepositoryLinkResource =
      createAWSRepositoryLinkDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
