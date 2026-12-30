// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({
  description:
    "A tag that can be added to an ElastiCache subnet group. Tags are composed of a Key/Value pair. You can use tags to categorize and track all your subnet groups. A tag with a null Value is permitted.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag);

export type AWSSubnetGroupProps = typeof AWSSubnetGroupPropsSchema.Type;

export const AWSSubnetGroupResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "elasticache",
    resource: "subnetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CacheSubnetGroupName"]],
    },
    primaryIdentifier: ["/properties/CacheSubnetGroupName"],
  },
);

export const AWSSubnetGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.String.annotate({
      description: "The description for the cache subnet group.",
    }),
    SubnetIds: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("subnet"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["SubnetId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).annotate({
      description: "The EC2 subnet IDs for the cache subnet group.",
    }),
    CacheSubnetGroupName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name for the cache subnet group. This value is stored as a lowercase string.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSSubnetGroupResourceSchema,
);

export type AWSSubnetGroupOutputs = typeof AWSSubnetGroupOutputsSchema.Type;

export const AWSSubnetGroupOutputsSchema = Schema.Struct({
  CacheSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for the cache subnet group. This value is stored as a lowercase string.",
    }),
  ),
});

export type AWSSubnetGroupRequest = typeof AWSSubnetGroupRequestSchema.Type;

export const AWSSubnetGroupRequestSchema = Schema.Struct({
  Description: Schema.String.annotate({
    description: "The description for the cache subnet group.",
  }),
  SubnetIds: Schema.Array(Schema.String).annotate({
    description: "The EC2 subnet IDs for the cache subnet group.",
  }),
  CacheSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for the cache subnet group. This value is stored as a lowercase string.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSSubnetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubnetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticache"),
  resource: Schema.tag("subnetgroup"),
});

/**
 * The AWSSubnetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubnetGroupResource<
  Props = AWSSubnetGroupProps,
> extends ResourceDeclaration<
  typeof AWSSubnetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The CacheSubnetGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CacheSubnetGroupName() {
    return this.readOutput(
      "CacheSubnetGroupName",
      Schema.requiredKey(
        AWSSubnetGroupOutputsSchema.fields.CacheSubnetGroupName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSubnetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSubnetGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSubnetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubnetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSubnetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubnetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubnetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubnetGroupResource(fields);
}

/**
 * The AWSSubnetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubnetGroup = Effect.fn("AWSSubnetGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSubnetGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSubnetGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSubnetGroupResourceTypeSchema,
    {
      propsSchema: AWSSubnetGroupPropsSchema,
      requestSchema: AWSSubnetGroupRequestSchema,
      outputsSchema: AWSSubnetGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSubnetGroupResource = createAWSSubnetGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
