// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Tags = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags",
});

const ResourceInputProperties = Schema.Struct({
  ClusterId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the cluster the node is on.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the channel placement group.",
    }),
  ),
  Nodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "List of nodes added to the channel placement group",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tags).annotate({
      description: "A collection of key-value pairs.",
    }),
  ),
});

const ChannelPlacementGroupState = Schema.Literals([
  "UNASSIGNED",
  "ASSIGNING",
  "ASSIGNED",
  "DELETING",
  "DELETED",
  "UNASSIGNING",
]).annotate({
  description: "The current state of the ChannelPlacementGroupState",
  identifier: "ChannelPlacementGroupState",
});

export type AWSChannelPlacementGroupProps =
  typeof AWSChannelPlacementGroupPropsSchema.Type;

export const AWSChannelPlacementGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "medialive",
    resource: "channelplacementgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ClusterId"]],
    },
    primaryIdentifier: ["/properties/Id", "/properties/ClusterId"],
  });

export const AWSChannelPlacementGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSChannelPlacementGroupResourceSchema,
);

export type AWSChannelPlacementGroupOutputs =
  typeof AWSChannelPlacementGroupOutputsSchema.Type;

export const AWSChannelPlacementGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the channel placement group.",
    }),
  ),
  Channels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "List of channel IDs added to the channel placement group.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Unique internal identifier." }),
  ),
  State: Schema.optionalKey(ChannelPlacementGroupState),
  ClusterId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the cluster the node is on.",
    }),
  ),
});

export type AWSChannelPlacementGroupRequest =
  typeof AWSChannelPlacementGroupRequestSchema.Type;

export const AWSChannelPlacementGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSChannelPlacementGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSChannelPlacementGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("channelplacementgroup"),
});

/**
 * The AWSChannelPlacementGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSChannelPlacementGroupResource<
  Props = AWSChannelPlacementGroupProps,
> extends ResourceDeclaration<
  typeof AWSChannelPlacementGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSChannelPlacementGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Channels getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Channels() {
    return this.readOutput(
      "Channels",
      Schema.requiredKey(AWSChannelPlacementGroupOutputsSchema.fields.Channels),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSChannelPlacementGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSChannelPlacementGroupOutputsSchema.fields.State),
    );
  }
  /**
   * The ClusterId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterId() {
    return this.readOutput(
      "ClusterId",
      Schema.requiredKey(
        AWSChannelPlacementGroupOutputsSchema.fields.ClusterId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSChannelPlacementGroupOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSChannelPlacementGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSChannelPlacementGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSChannelPlacementGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSChannelPlacementGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSChannelPlacementGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSChannelPlacementGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSChannelPlacementGroupResource(fields);
}

/**
 * The AWSChannelPlacementGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSChannelPlacementGroup = Effect.fn("AWSChannelPlacementGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSChannelPlacementGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSChannelPlacementGroupPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSChannelPlacementGroupResourceTypeSchema,
      {
        propsSchema: AWSChannelPlacementGroupPropsSchema,
        requestSchema: AWSChannelPlacementGroupRequestSchema,
        outputsSchema: AWSChannelPlacementGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSChannelPlacementGroupResource =
      createAWSChannelPlacementGroupDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
