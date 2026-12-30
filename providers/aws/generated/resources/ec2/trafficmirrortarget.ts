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

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  NetworkLoadBalancerArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Network Load Balancer that is associated with the target.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the Traffic Mirror target.",
    }),
  ),
  NetworkInterfaceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The network interface ID that is associated with the target.",
    }),
  ),
  GatewayLoadBalancerEndpointId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Gateway Load Balancer endpoint.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: " The tags to assign to the Traffic Mirror target.",
    }),
  ),
});

export type AWSTrafficMirrorTargetProps =
  typeof AWSTrafficMirrorTargetPropsSchema.Type;

export const AWSTrafficMirrorTargetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "trafficmirrortarget",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["GatewayLoadBalancerEndpointId"],
        ["NetworkLoadBalancerArn"],
        ["NetworkInterfaceId"],
        ["Description"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSTrafficMirrorTargetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrafficMirrorTargetResourceSchema,
);

export type AWSTrafficMirrorTargetOutputs =
  typeof AWSTrafficMirrorTargetOutputsSchema.Type;

export const AWSTrafficMirrorTargetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSTrafficMirrorTargetRequest =
  typeof AWSTrafficMirrorTargetRequestSchema.Type;

export const AWSTrafficMirrorTargetRequestSchema = ResourceInputProperties;

/**
 * The AWSTrafficMirrorTargetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrafficMirrorTargetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("trafficmirrortarget"),
});

/**
 * The AWSTrafficMirrorTargetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrafficMirrorTargetResource<
  Props = AWSTrafficMirrorTargetProps,
> extends ResourceDeclaration<
  typeof AWSTrafficMirrorTargetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTrafficMirrorTargetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrafficMirrorTargetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSTrafficMirrorTargetOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTrafficMirrorTargetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrafficMirrorTargetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrafficMirrorTargetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrafficMirrorTargetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrafficMirrorTargetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrafficMirrorTargetResource(fields);
}

/**
 * The AWSTrafficMirrorTarget function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrafficMirrorTarget = Effect.fn("AWSTrafficMirrorTarget")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTrafficMirrorTargetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTrafficMirrorTargetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTrafficMirrorTargetResourceTypeSchema,
      {
        propsSchema: AWSTrafficMirrorTargetPropsSchema,
        requestSchema: AWSTrafficMirrorTargetRequestSchema,
        outputsSchema: AWSTrafficMirrorTargetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTrafficMirrorTargetResource =
      createAWSTrafficMirrorTargetDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
