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
    "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-zA-Z-]+:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
    "u",
  ),
);

const EcrRepositoryPrefix = Schema.String.annotate({
  description:
    "The ECRRepositoryPrefix is a custom alias for upstream registry url.",
}).check(
  Schema.isMinCodePoints(2),
  Schema.isMaxCodePoints(30),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
    identifier: "EcrRepositoryPrefix",
  }),
);

const UpstreamRegistryUrl = Schema.String.annotate({
  description:
    "The upstreamRegistryUrl is the endpoint of upstream registry url of the public repository to be cached",
  identifier: "UpstreamRegistryUrl",
});

const CredentialArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the AWS Secrets Manager secret that identifies the credentials to authenticate to the upstream registry.",
}).check(
  Schema.isMinCodePoints(50),
  Schema.isMaxCodePoints(612),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^arn:[a-zA-Z-]+:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
    identifier: "CredentialArn",
  }),
);

const UpstreamRegistry = Schema.String.annotate({
  description: "The name of the upstream registry.",
  identifier: "UpstreamRegistry",
});

const CustomRoleArn = Schema.String.annotate({
  description:
    "The ARN of the IAM role to be assumed by Amazon ECR to authenticate to ECR upstream registry. This role must be in the same account as the registry that you are configuring.",
}).check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "CustomRoleArn",
  }),
);

const UpstreamRepositoryPrefix = Schema.String.annotate({
  description:
    "The repository name prefix of upstream registry to match with the upstream repository name. When this field isn't specified, Amazon ECR will use the `ROOT`.",
}).check(
  Schema.isMinCodePoints(2),
  Schema.isMaxCodePoints(30),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
    identifier: "UpstreamRepositoryPrefix",
  }),
);

const ResourceInputProperties = Schema.Struct({
  EcrRepositoryPrefix: Schema.optionalKey(EcrRepositoryPrefix),
  UpstreamRegistryUrl: Schema.optionalKey(UpstreamRegistryUrl),
  CredentialArn: Schema.optionalKey(CredentialArn),
  UpstreamRegistry: Schema.optionalKey(UpstreamRegistry),
  CustomRoleArn: Schema.optionalKey(CustomRoleArn),
  UpstreamRepositoryPrefix: Schema.optionalKey(UpstreamRepositoryPrefix),
});

export type AWSPullThroughCacheRuleProps =
  typeof AWSPullThroughCacheRulePropsSchema.Type;

export const AWSPullThroughCacheRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecr",
    resource: "pullthroughcacherule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["EcrRepositoryPrefix"],
        ["UpstreamRegistryUrl"],
        ["CredentialArn"],
        ["UpstreamRegistry"],
        ["CustomRoleArn"],
        ["UpstreamRepositoryPrefix"],
      ],
    },
    primaryIdentifier: ["/properties/EcrRepositoryPrefix"],
  });

export const AWSPullThroughCacheRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPullThroughCacheRuleResourceSchema,
);

export type AWSPullThroughCacheRuleOutputs =
  typeof AWSPullThroughCacheRuleOutputsSchema.Type;

export const AWSPullThroughCacheRuleOutputsSchema = Schema.Struct({
  EcrRepositoryPrefix: Schema.optionalKey(EcrRepositoryPrefix),
});

export type AWSPullThroughCacheRuleRequest =
  typeof AWSPullThroughCacheRuleRequestSchema.Type;

export const AWSPullThroughCacheRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSPullThroughCacheRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPullThroughCacheRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecr"),
  resource: Schema.tag("pullthroughcacherule"),
});

/**
 * The AWSPullThroughCacheRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPullThroughCacheRuleResource<
  Props = AWSPullThroughCacheRuleProps,
> extends ResourceDeclaration<
  typeof AWSPullThroughCacheRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The EcrRepositoryPrefix getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EcrRepositoryPrefix() {
    return this.readOutput(
      "EcrRepositoryPrefix",
      Schema.requiredKey(
        AWSPullThroughCacheRuleOutputsSchema.fields.EcrRepositoryPrefix,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPullThroughCacheRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSPullThroughCacheRuleOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPullThroughCacheRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPullThroughCacheRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPullThroughCacheRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPullThroughCacheRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPullThroughCacheRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPullThroughCacheRuleResource(fields);
}

/**
 * The AWSPullThroughCacheRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPullThroughCacheRule = Effect.fn("AWSPullThroughCacheRule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPullThroughCacheRuleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSPullThroughCacheRulePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPullThroughCacheRuleResourceTypeSchema,
      {
        propsSchema: AWSPullThroughCacheRulePropsSchema,
        requestSchema: AWSPullThroughCacheRuleRequestSchema,
        outputsSchema: AWSPullThroughCacheRuleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPullThroughCacheRuleResource =
      createAWSPullThroughCacheRuleDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
