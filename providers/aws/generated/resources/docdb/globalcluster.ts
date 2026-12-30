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
  new globalThis.RegExp("^[a-zA-Z]{1}(?:-?[a-zA-Z0-9]){0,62}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?=.{40,128}$)arn.*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "A key-value pair to associate with an Amazon DocumentDB resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  GlobalClusterIdentifier: Schema.String.annotate({
    description: "The cluster identifier of the global cluster.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  SourceDBClusterIdentifier: Schema.optionalKey(
    Schema.Union(
      [
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) to use as the primary cluster of the global cluster. You may also choose to instead specify the DBClusterIdentifier. If you provide a value for this parameter, don't specify values for the following settings because Amazon DocumentDB uses the values from the specified source DB cluster: Engine, EngineVersion, StorageEncrypted",
        }).check(resourcePattern_1),
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) to use as the primary cluster of the global cluster. You may also choose to instead specify the DBClusterIdentifier. If you provide a value for this parameter, don't specify values for the following settings because Amazon DocumentDB uses the values from the specified source DB cluster: Engine, EngineVersion, StorageEncrypted",
        }).check(resourcePattern_2),
      ],
      { mode: "oneOf" },
    ),
  ),
  Engine: Schema.optionalKey(
    Schema.Literal("docdb").annotate({
      description: "The database engine to use for this global cluster.",
    }),
  ),
  EngineVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The engine version to use for this global cluster.",
    }),
  ),
  DeletionProtection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the global cluster has deletion protection enabled. The global cluster can't be deleted when deletion protection is enabled.",
    }),
  ),
  StorageEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the global cluster has storage encryption enabled.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags to be assigned to the Amazon DocumentDB resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSGlobalClusterProps = typeof AWSGlobalClusterPropsSchema.Type;

export const AWSGlobalClusterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "docdb",
    resource: "globalcluster",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Engine"],
        ["EngineVersion"],
        ["GlobalClusterIdentifier"],
        ["SourceDBClusterIdentifier"],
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
  GlobalClusterArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the global cluster.",
    }),
  ),
  GlobalClusterResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Region-unique, immutable identifier for the global database cluster. This identifier is found in AWS CloudTrail log entries whenever the AWS KMS key for the DB cluster is accessed.",
    }),
  ),
  GlobalClusterIdentifier: Schema.String.annotate({
    description: "The cluster identifier of the global cluster.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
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
  service: Schema.tag("docdb"),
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
   * The GlobalClusterArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalClusterArn() {
    return this.readOutput(
      "GlobalClusterArn",
      Schema.requiredKey(AWSGlobalClusterOutputsSchema.fields.GlobalClusterArn),
    );
  }
  /**
   * The GlobalClusterResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalClusterResourceId() {
    return this.readOutput(
      "GlobalClusterResourceId",
      Schema.requiredKey(
        AWSGlobalClusterOutputsSchema.fields.GlobalClusterResourceId,
      ),
    );
  }
  /**
   * The GlobalClusterIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalClusterIdentifier() {
    return this.readOutput(
      "GlobalClusterIdentifier",
      AWSGlobalClusterOutputsSchema.fields.GlobalClusterIdentifier,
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
