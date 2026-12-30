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
  new globalThis.RegExp("[a-zA-Z0-9-\\.]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:matchmakingruleset\\/[a-zA-Z0-9-\\.]*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 256 Unicode characters in length.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "A unique identifier for the matchmaking rule set.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_1),
  RuleSetBody: Schema.String.annotate({
    description:
      "A collection of matchmaking rules, formatted as a JSON string.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(65535)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSMatchmakingRuleSetProps =
  typeof AWSMatchmakingRuleSetPropsSchema.Type;

export const AWSMatchmakingRuleSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "gamelift",
    resource: "matchmakingruleset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["RuleSetBody"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSMatchmakingRuleSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMatchmakingRuleSetResourceSchema,
);

export type AWSMatchmakingRuleSetOutputs =
  typeof AWSMatchmakingRuleSetOutputsSchema.Type;

export const AWSMatchmakingRuleSetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift matchmaking rule set resource and uniquely identifies it.",
    }).check(resourcePattern_2),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "A unique identifier for the matchmaking rule set.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_1),
});

export type AWSMatchmakingRuleSetRequest =
  typeof AWSMatchmakingRuleSetRequestSchema.Type;

export const AWSMatchmakingRuleSetRequestSchema = ResourceInputProperties;

/**
 * The AWSMatchmakingRuleSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMatchmakingRuleSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("gamelift"),
  resource: Schema.tag("matchmakingruleset"),
});

/**
 * The AWSMatchmakingRuleSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMatchmakingRuleSetResource<
  Props = AWSMatchmakingRuleSetProps,
> extends ResourceDeclaration<
  typeof AWSMatchmakingRuleSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMatchmakingRuleSetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSMatchmakingRuleSetOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSMatchmakingRuleSetOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMatchmakingRuleSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSMatchmakingRuleSetOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMatchmakingRuleSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMatchmakingRuleSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMatchmakingRuleSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMatchmakingRuleSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMatchmakingRuleSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMatchmakingRuleSetResource(fields);
}

/**
 * The AWSMatchmakingRuleSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMatchmakingRuleSet = Effect.fn("AWSMatchmakingRuleSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMatchmakingRuleSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMatchmakingRuleSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMatchmakingRuleSetResourceTypeSchema,
      {
        propsSchema: AWSMatchmakingRuleSetPropsSchema,
        requestSchema: AWSMatchmakingRuleSetRequestSchema,
        outputsSchema: AWSMatchmakingRuleSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMatchmakingRuleSetResource =
      createAWSMatchmakingRuleSetDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
