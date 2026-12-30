// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ResourceInputAlternatives = Schema.Literals([
  "full-load",
  "full-load-and-cdc",
  "cdc",
]).annotate({
  description:
    "The type of AWS DMS Serverless replication to provision using this replication configuration",
});

const ComputeConfig = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(Schema.String),
  DnsNameServers: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
  MaxCapacityUnits: Schema.Int,
  MinCapacityUnits: Schema.optionalKey(Schema.Int),
  MultiAZ: Schema.optionalKey(Schema.Boolean),
  PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
  ReplicationSubnetGroupId: Schema.optionalKey(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    "Configuration parameters for provisioning a AWS DMS Serverless replication",
  identifier: "ComputeConfig",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "<p>Tag key.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "<p>Tag value.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description:
    "<p>The key or keys of the key-value pairs for the resource tag or tags assigned to the\n            resource.</p>",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "<p>Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.</p>",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(200));

export type AWSReplicationConfigProps =
  typeof AWSReplicationConfigPropsSchema.Type;

export const AWSReplicationConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "dms",
    resource: "replicationconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceIdentifier"]],
    },
    primaryIdentifier: ["/properties/ReplicationConfigArn"],
  });

export const AWSReplicationConfigPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ReplicationConfigIdentifier: Schema.String.annotate({
      description: "A unique identifier of replication configuration",
    }),
    SourceEndpointArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the source endpoint for this AWS DMS Serverless replication configuration",
    }),
    TargetEndpointArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the target endpoint for this AWS DMS Serverless replication configuration",
    }),
    ReplicationType: ResourceInputAlternatives,
    ComputeConfig: ComputeConfig,
    ReplicationSettings: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "JSON settings for Servereless replications that are provisioned using this replication configuration",
      }),
    ),
    SupplementalSettings: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description: "JSON settings for specifying supplemental data",
      }),
    ),
    ResourceIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A unique value or name that you get set for a given resource that can be used to construct an Amazon Resource Name (ARN) for that resource",
      }),
    ),
    TableMappings: Schema.Record(
      Schema.String,
      ResourceInputJsonSchema,
    ).annotate({
      description:
        "JSON table mappings for AWS DMS Serverless replications that are provisioned using this replication configuration",
    }),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSReplicationConfigResourceSchema,
);

export type AWSReplicationConfigOutputs =
  typeof AWSReplicationConfigOutputsSchema.Type;

export const AWSReplicationConfigOutputsSchema = Schema.Struct({
  ReplicationConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the Replication Config",
    }),
  ),
});

export type AWSReplicationConfigRequest =
  typeof AWSReplicationConfigRequestSchema.Type;

export const AWSReplicationConfigRequestSchema = Schema.Struct({
  ReplicationConfigIdentifier: Schema.String.annotate({
    description: "A unique identifier of replication configuration",
  }),
  SourceEndpointArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the source endpoint for this AWS DMS Serverless replication configuration",
  }),
  TargetEndpointArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the target endpoint for this AWS DMS Serverless replication configuration",
  }),
  ReplicationType: ResourceInputAlternatives,
  ComputeConfig: ComputeConfig,
  ReplicationSettings: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "JSON settings for Servereless replications that are provisioned using this replication configuration",
    }),
  ),
  SupplementalSettings: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description: "JSON settings for specifying supplemental data",
    }),
  ),
  ResourceIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique value or name that you get set for a given resource that can be used to construct an Amazon Resource Name (ARN) for that resource",
    }),
  ),
  TableMappings: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "JSON table mappings for AWS DMS Serverless replications that are provisioned using this replication configuration",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSReplicationConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReplicationConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dms"),
  resource: Schema.tag("replicationconfig"),
});

/**
 * The AWSReplicationConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReplicationConfigResource<
  Props = AWSReplicationConfigProps,
> extends ResourceDeclaration<
  typeof AWSReplicationConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The ReplicationConfigArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReplicationConfigArn() {
    return this.readOutput(
      "ReplicationConfigArn",
      Schema.requiredKey(
        AWSReplicationConfigOutputsSchema.fields.ReplicationConfigArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReplicationConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReplicationConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReplicationConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReplicationConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReplicationConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReplicationConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReplicationConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReplicationConfigResource(fields);
}

/**
 * The AWSReplicationConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReplicationConfig = Effect.fn("AWSReplicationConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSReplicationConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSReplicationConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSReplicationConfigResourceTypeSchema,
      {
        propsSchema: AWSReplicationConfigPropsSchema,
        requestSchema: AWSReplicationConfigRequestSchema,
        outputsSchema: AWSReplicationConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSReplicationConfigResource =
      createAWSReplicationConfigDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
