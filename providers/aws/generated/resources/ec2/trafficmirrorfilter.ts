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

const TrafficMirrorNetworkService = Schema.Literal("amazon-dns").annotate({
  description:
    "The network service traffic that is associated with the traffic mirror filter.",
  identifier: "TrafficMirrorNetworkService",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  NetworkServices: Schema.optionalKey(
    Schema.Array(TrafficMirrorNetworkService)
      .annotate({
        description:
          "The network service that is associated with the traffic mirror filter.",
      })
      .check(Schema.isUnique()),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of a traffic mirror filter.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags for a traffic mirror filter.",
    }),
  ),
});

export type AWSTrafficMirrorFilterProps =
  typeof AWSTrafficMirrorFilterPropsSchema.Type;

export const AWSTrafficMirrorFilterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "trafficmirrorfilter",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Description"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSTrafficMirrorFilterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrafficMirrorFilterResourceSchema,
);

export type AWSTrafficMirrorFilterOutputs =
  typeof AWSTrafficMirrorFilterOutputsSchema.Type;

export const AWSTrafficMirrorFilterOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of a traffic mirror filter.",
    }),
  ),
});

export type AWSTrafficMirrorFilterRequest =
  typeof AWSTrafficMirrorFilterRequestSchema.Type;

export const AWSTrafficMirrorFilterRequestSchema = ResourceInputProperties;

/**
 * The AWSTrafficMirrorFilterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrafficMirrorFilterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("trafficmirrorfilter"),
});

/**
 * The AWSTrafficMirrorFilterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrafficMirrorFilterResource<
  Props = AWSTrafficMirrorFilterProps,
> extends ResourceDeclaration<
  typeof AWSTrafficMirrorFilterResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTrafficMirrorFilterOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrafficMirrorFilterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSTrafficMirrorFilterOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTrafficMirrorFilterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrafficMirrorFilterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrafficMirrorFilterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrafficMirrorFilterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrafficMirrorFilterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrafficMirrorFilterResource(fields);
}

/**
 * The AWSTrafficMirrorFilter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrafficMirrorFilter = Effect.fn("AWSTrafficMirrorFilter")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTrafficMirrorFilterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTrafficMirrorFilterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTrafficMirrorFilterResourceTypeSchema,
      {
        propsSchema: AWSTrafficMirrorFilterPropsSchema,
        requestSchema: AWSTrafficMirrorFilterRequestSchema,
        outputsSchema: AWSTrafficMirrorFilterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTrafficMirrorFilterResource =
      createAWSTrafficMirrorFilterDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
