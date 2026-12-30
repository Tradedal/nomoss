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
  new globalThis.RegExp("^[a-z]*fleet-[a-zA-Z0-9\\-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(".*\\S.*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:alias\\/alias-\\S+", "u"),
);

const RoutingStrategy = Schema.Union([
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The message text to be used with a terminal routing strategy. If you specify TERMINAL for the Type property, you must specify this property.",
      }),
    ),
    FleetId: Schema.String.annotate({
      description:
        "A unique identifier for a fleet that the alias points to. If you specify SIMPLE for the Type property, you must specify this property.",
    }).check(resourcePattern_1),
    Type: Schema.Literals(["SIMPLE", "TERMINAL"]).annotate({
      description:
        "Simple routing strategy. The alias resolves to one specific fleet. Use this type when routing to active fleets.",
    }),
  }),
  Schema.Struct({
    Message: Schema.String.annotate({
      description:
        "The message text to be used with a terminal routing strategy. If you specify TERMINAL for the Type property, you must specify this property.",
    }),
    FleetId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A unique identifier for a fleet that the alias points to. If you specify SIMPLE for the Type property, you must specify this property.",
      }).check(resourcePattern_1),
    ),
    Type: Schema.Literals(["SIMPLE", "TERMINAL"]).annotate({
      description:
        "Simple routing strategy. The alias resolves to one specific fleet. Use this type when routing to active fleets.",
    }),
  }),
]).annotate({ identifier: "RoutingStrategy" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A human-readable description of the alias.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Name: Schema.String.annotate({
    description:
      "A descriptive label that is associated with an alias. Alias names do not need to be unique.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_2,
  ),
  RoutingStrategy: RoutingStrategy,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSAliasProps = typeof AWSAliasPropsSchema.Type;

export const AWSAliasResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "gamelift",
  resource: "alias",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/AliasId"],
});

export const AWSAliasPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAliasResourceSchema,
);

export type AWSAliasOutputs = typeof AWSAliasOutputsSchema.Type;

export const AWSAliasOutputsSchema = Schema.Struct({
  AliasId: Schema.optionalKey(
    Schema.String.annotate({ description: "Unique alias ID" }),
  ),
  AliasArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Alias resource and uniquely identifies it. ARNs are unique across all Regions. In a GameLift Alias ARN, the resource ID matches the AliasId value.",
    }).check(resourcePattern_3),
  ),
});

export type AWSAliasRequest = typeof AWSAliasRequestSchema.Type;

export const AWSAliasRequestSchema = ResourceInputProperties;

/**
 * The AWSAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("gamelift"),
  resource: Schema.tag("alias"),
});

/**
 * The AWSAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAliasResource<
  Props = AWSAliasProps,
> extends ResourceDeclaration<typeof AWSAliasResourceTypeSchema.Type, Props> {
  /**
   * The AliasId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AliasId() {
    return this.readOutput(
      "AliasId",
      Schema.requiredKey(AWSAliasOutputsSchema.fields.AliasId),
    );
  }
  /**
   * The AliasArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AliasArn() {
    return this.readOutput(
      "AliasArn",
      Schema.requiredKey(AWSAliasOutputsSchema.fields.AliasArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAliasOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAliasOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAliasDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAliasResource(fields);
}

/**
 * The AWSAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAlias = Effect.fn("AWSAlias")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAliasProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAliasPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAliasResourceTypeSchema, {
    propsSchema: AWSAliasPropsSchema,
    requestSchema: AWSAliasRequestSchema,
    outputsSchema: AWSAliasOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAliasResource = createAWSAliasDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
