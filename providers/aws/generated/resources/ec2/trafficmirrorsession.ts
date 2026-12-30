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
  Key: Schema.String,
  Value: Schema.String,
}).annotate({
  description:
    "A key-value pair to associate with a traffic mirror session resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  NetworkInterfaceId: Schema.String.annotate({
    description: "The ID of the source network interface.",
  }),
  TrafficMirrorTargetId: Schema.String.annotate({
    description: "The ID of a Traffic Mirror target.",
  }),
  TrafficMirrorFilterId: Schema.String.annotate({
    description: "The ID of a Traffic Mirror filter.",
  }),
  PacketLength: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of bytes in each packet to mirror.",
    }).check(Schema.isInt()),
  ),
  SessionNumber: Schema.Number.annotate({
    description:
      "The session number determines the order in which sessions are evaluated when an interface is used by multiple sessions. The first session with a matching filter is the one that mirrors the packets.",
  }).check(Schema.isInt()),
  VirtualNetworkId: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The VXLAN ID for the Traffic Mirror session.",
    }).check(Schema.isInt()),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the Traffic Mirror session.",
    }),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the account that owns the Traffic Mirror session.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags assigned to the Traffic Mirror session.",
    }),
  ),
});

export type AWSTrafficMirrorSessionProps =
  typeof AWSTrafficMirrorSessionPropsSchema.Type;

export const AWSTrafficMirrorSessionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "trafficmirrorsession",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSTrafficMirrorSessionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrafficMirrorSessionResourceSchema,
);

export type AWSTrafficMirrorSessionOutputs =
  typeof AWSTrafficMirrorSessionOutputsSchema.Type;

export const AWSTrafficMirrorSessionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of a Traffic Mirror session.",
    }),
  ),
});

export type AWSTrafficMirrorSessionRequest =
  typeof AWSTrafficMirrorSessionRequestSchema.Type;

export const AWSTrafficMirrorSessionRequestSchema = ResourceInputProperties;

/**
 * The AWSTrafficMirrorSessionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrafficMirrorSessionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("trafficmirrorsession"),
});

/**
 * The AWSTrafficMirrorSessionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrafficMirrorSessionResource<
  Props = AWSTrafficMirrorSessionProps,
> extends ResourceDeclaration<
  typeof AWSTrafficMirrorSessionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTrafficMirrorSessionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrafficMirrorSessionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSTrafficMirrorSessionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTrafficMirrorSessionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrafficMirrorSessionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrafficMirrorSessionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrafficMirrorSessionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrafficMirrorSessionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrafficMirrorSessionResource(fields);
}

/**
 * The AWSTrafficMirrorSession function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrafficMirrorSession = Effect.fn("AWSTrafficMirrorSession")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTrafficMirrorSessionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSTrafficMirrorSessionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTrafficMirrorSessionResourceTypeSchema,
      {
        propsSchema: AWSTrafficMirrorSessionPropsSchema,
        requestSchema: AWSTrafficMirrorSessionRequestSchema,
        outputsSchema: AWSTrafficMirrorSessionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTrafficMirrorSessionResource =
      createAWSTrafficMirrorSessionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
