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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z]{1}(?:-?[a-zA-Z0-9]){0,62}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?=.{40,128}$)arn.*", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "aurora",
  "aurora-mysql",
  "aurora-postgresql",
]).annotate({
  description:
    "The name of the database engine to be used for this DB cluster. Valid Values: aurora (for MySQL 5.6-compatible Aurora), aurora-mysql (for MySQL 5.7-compatible Aurora).\nIf you specify the SourceDBClusterIdentifier property, don't specify this property. The value is inherited from the cluster.",
});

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

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const ResourceInputAlternatives_1 = Schema.Union(
  [
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) to use as the primary cluster of the global database. This parameter is optional. This parameter is stored as a lowercase string.",
    }).check(resourcePattern_1),
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) to use as the primary cluster of the global database. This parameter is optional. This parameter is stored as a lowercase string.",
    }).check(resourcePattern_2),
  ],
  { mode: "oneOf" },
);

const GlobalEndpoint = Schema.Struct({
  Address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The writer endpoint for the global database cluster. This endpoint always points to the writer DB instance in the current primary cluster.",
    }),
  ),
}).annotate({ identifier: "GlobalEndpoint" });

export type AWSGlobalClusterProps = typeof AWSGlobalClusterPropsSchema.Type;

export const AWSGlobalClusterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rds",
    resource: "globalcluster",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["GlobalClusterIdentifier"],
        ["SourceDBClusterIdentifier"],
        ["StorageEncrypted"],
        ["Engine"],
      ],
    },
    primaryIdentifier: ["/properties/GlobalClusterIdentifier"],
  });

export const AWSGlobalClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Engine: Schema.optionalKey(ResourceInputAlternatives),
    Tags: Schema.optionalKey(ResourceInputItems),
    EngineLifecycleSupport: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The life cycle type of the global cluster. You can use this setting to enroll your global cluster into Amazon RDS Extended Support.",
      }),
    ),
    EngineVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The version number of the database engine to use. If you specify the SourceDBClusterIdentifier property, don't specify this property. The value is inherited from the cluster.",
      }),
    ),
    DeletionProtection: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "The deletion protection setting for the new global database. The global database can't be deleted when deletion protection is enabled.",
      }),
    ),
    GlobalClusterIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The cluster identifier of the new global database cluster. This parameter is stored as a lowercase string.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(63),
        resourcePattern_1,
      ),
    ),
    SourceDBClusterIdentifier: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("rds"),
              resource: Schema.Literal("dbcluster"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["DBClusterIdentifier"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        ResourceInputAlternatives_1,
      ]),
    ),
    StorageEncrypted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          " The storage encryption setting for the new global database cluster.\nIf you specify the SourceDBClusterIdentifier property, don't specify this property. The value is inherited from the cluster.",
      }),
    ),
  }),
  AWSGlobalClusterResourceSchema,
);

export type AWSGlobalClusterOutputs = typeof AWSGlobalClusterOutputsSchema.Type;

export const AWSGlobalClusterOutputsSchema = Schema.Struct({
  GlobalEndpoint: Schema.optionalKey(GlobalEndpoint),
  GlobalClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The cluster identifier of the new global database cluster. This parameter is stored as a lowercase string.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ),
});

export type AWSGlobalClusterRequest = typeof AWSGlobalClusterRequestSchema.Type;

export const AWSGlobalClusterRequestSchema = Schema.Struct({
  Engine: Schema.optionalKey(ResourceInputAlternatives),
  Tags: Schema.optionalKey(ResourceInputItems),
  EngineLifecycleSupport: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The life cycle type of the global cluster. You can use this setting to enroll your global cluster into Amazon RDS Extended Support.",
    }),
  ),
  EngineVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version number of the database engine to use. If you specify the SourceDBClusterIdentifier property, don't specify this property. The value is inherited from the cluster.",
    }),
  ),
  DeletionProtection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The deletion protection setting for the new global database. The global database can't be deleted when deletion protection is enabled.",
    }),
  ),
  GlobalClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The cluster identifier of the new global database cluster. This parameter is stored as a lowercase string.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ),
  SourceDBClusterIdentifier: Schema.optionalKey(ResourceInputAlternatives_1),
  StorageEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        " The storage encryption setting for the new global database cluster.\nIf you specify the SourceDBClusterIdentifier property, don't specify this property. The value is inherited from the cluster.",
    }),
  ),
});

/**
 * The AWSGlobalClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGlobalClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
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
   * The GlobalEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalEndpoint() {
    return this.readOutput(
      "GlobalEndpoint",
      Schema.requiredKey(AWSGlobalClusterOutputsSchema.fields.GlobalEndpoint),
    );
  }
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
