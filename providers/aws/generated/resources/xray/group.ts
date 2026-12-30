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

const InsightsConfiguration = Schema.Struct({
  InsightsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set the InsightsEnabled value to true to enable insights or false to disable insights.",
    }),
  ),
  NotificationsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.",
    }),
  ),
}).annotate({ identifier: "InsightsConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag." }),
  Value: Schema.String.annotate({ description: "The value for the tag." }),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag).annotate({
  description: "An array of key-value pairs to apply to this resource.",
  identifier: "Tags",
});

const ResourceInputProperties = Schema.Struct({
  FilterExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The filter expression defining criteria by which to group traces.",
    }),
  ),
  GroupName: Schema.String.annotate({
    description:
      "The case-sensitive name of the new group. Names must be unique.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32)),
  InsightsConfiguration: Schema.optionalKey(InsightsConfiguration),
  Tags: Schema.optionalKey(Tags),
});

export type AWSGroupProps = typeof AWSGroupPropsSchema.Type;

export const AWSGroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "xray",
  resource: "group",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/GroupARN"],
});

export const AWSGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGroupResourceSchema,
);

export type AWSGroupOutputs = typeof AWSGroupOutputsSchema.Type;

export const AWSGroupOutputsSchema = Schema.Struct({
  GroupARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the group that was generated on creation.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(400)),
  ),
});

export type AWSGroupRequest = typeof AWSGroupRequestSchema.Type;

export const AWSGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("xray"),
  resource: Schema.tag("group"),
});

/**
 * The AWSGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGroupResource<
  Props = AWSGroupProps,
> extends ResourceDeclaration<typeof AWSGroupResourceTypeSchema.Type, Props> {
  /**
   * The GroupARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupARN() {
    return this.readOutput(
      "GroupARN",
      Schema.requiredKey(AWSGroupOutputsSchema.fields.GroupARN),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGroupOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGroupDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGroupResource(fields);
}

/**
 * The AWSGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGroup = Effect.fn("AWSGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGroupPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSGroupResourceTypeSchema, {
    propsSchema: AWSGroupPropsSchema,
    requestSchema: AWSGroupRequestSchema,
    outputsSchema: AWSGroupOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSGroupResource = createAWSGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
