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
  new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  GlobalClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The cluster identifier of the global database cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
  SourceDBClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of an existing Neptune DB cluster to use as the primary cluster of the new global database.",
    }),
  ),
  Engine: Schema.optionalKey(
    Schema.Literal("neptune").annotate({
      description: "The name of the database engine.",
    }),
  ),
  EngineVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version number of the database engine.",
    }),
  ),
  DeletionProtection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether deletion protection is enabled.",
    }),
  ),
  StorageEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the global database cluster is storage encrypted.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSGlobalClusterProps = typeof AWSGlobalClusterPropsSchema.Type;

export const AWSGlobalClusterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "neptune",
    resource: "globalcluster",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["GlobalClusterIdentifier"],
        ["SourceDBClusterIdentifier"],
        ["Engine"],
        ["StorageEncrypted"],
      ],
    },
    primaryIdentifier: ["/properties/GlobalClusterIdentifier"],
  });

export const AWSGlobalClusterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGlobalClusterResourceSchema,
);

export type AWSGlobalClusterOutputs = typeof AWSGlobalClusterOutputsSchema.Type;

export const AWSGlobalClusterOutputsSchema = Schema.Struct({
  GlobalClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The cluster identifier of the global database cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
});

export type AWSGlobalClusterRequest = typeof AWSGlobalClusterRequestSchema.Type;

export const AWSGlobalClusterRequestSchema = ResourceInputProperties;

/**
 * The AWSGlobalClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGlobalClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("neptune"),
  resource: Schema.tag("globalcluster"),
});

/**
 * The AWSGlobalClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGlobalClusterResource<
  Props = AWSGlobalClusterProps,
> extends ResourceDeclaration<
  typeof AWSGlobalClusterResourceTypeSchema.Type,
  Props
> {
  /**
   * The GlobalClusterIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalClusterIdentifier() {
    return this.readOutput(
      "GlobalClusterIdentifier",
      Schema.requiredKey(
        AWSGlobalClusterOutputsSchema.fields.GlobalClusterIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGlobalClusterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGlobalClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGlobalClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGlobalClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGlobalClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGlobalClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGlobalClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGlobalClusterResource(fields);
}

/**
 * The AWSGlobalCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGlobalCluster = Effect.fn("AWSGlobalCluster")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGlobalClusterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGlobalClusterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGlobalClusterResourceTypeSchema,
      {
        propsSchema: AWSGlobalClusterPropsSchema,
        requestSchema: AWSGlobalClusterRequestSchema,
        outputsSchema: AWSGlobalClusterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGlobalClusterResource =
      createAWSGlobalClusterDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
