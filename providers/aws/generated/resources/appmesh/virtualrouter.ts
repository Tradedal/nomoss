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

const PortMapping = Schema.Struct({
  Protocol: Schema.String,
  Port: Schema.Int,
}).annotate({ identifier: "PortMapping" });

const VirtualRouterListener = Schema.Struct({
  PortMapping: PortMapping,
}).annotate({ identifier: "VirtualRouterListener" });

const VirtualRouterSpec = Schema.Struct({
  Listeners: Schema.Array(VirtualRouterListener),
}).annotate({ identifier: "VirtualRouterSpec" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  MeshName: Schema.String,
  VirtualRouterName: Schema.optionalKey(Schema.String),
  MeshOwner: Schema.optionalKey(Schema.String),
  Spec: VirtualRouterSpec,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSVirtualRouterProps = typeof AWSVirtualRouterPropsSchema.Type;

export const AWSVirtualRouterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appmesh",
    resource: "virtualrouter",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MeshName"], ["VirtualRouterName"], ["MeshOwner"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSVirtualRouterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVirtualRouterResourceSchema,
);

export type AWSVirtualRouterOutputs = typeof AWSVirtualRouterOutputsSchema.Type;

export const AWSVirtualRouterOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  ResourceOwner: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Uid: Schema.optionalKey(Schema.String),
});

export type AWSVirtualRouterRequest = typeof AWSVirtualRouterRequestSchema.Type;

export const AWSVirtualRouterRequestSchema = ResourceInputProperties;

/**
 * The AWSVirtualRouterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVirtualRouterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appmesh"),
  resource: Schema.tag("virtualrouter"),
});

/**
 * The AWSVirtualRouterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVirtualRouterResource<
  Props = AWSVirtualRouterProps,
> extends ResourceDeclaration<
  typeof AWSVirtualRouterResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVirtualRouterOutputsSchema.fields.Id),
    );
  }
  /**
   * The ResourceOwner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceOwner() {
    return this.readOutput(
      "ResourceOwner",
      Schema.requiredKey(AWSVirtualRouterOutputsSchema.fields.ResourceOwner),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSVirtualRouterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Uid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uid() {
    return this.readOutput(
      "Uid",
      Schema.requiredKey(AWSVirtualRouterOutputsSchema.fields.Uid),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVirtualRouterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVirtualRouterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVirtualRouterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVirtualRouterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVirtualRouterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVirtualRouterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVirtualRouterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVirtualRouterResource(fields);
}

/**
 * The AWSVirtualRouter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVirtualRouter = Effect.fn("AWSVirtualRouter")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVirtualRouterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVirtualRouterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVirtualRouterResourceTypeSchema,
      {
        propsSchema: AWSVirtualRouterPropsSchema,
        requestSchema: AWSVirtualRouterRequestSchema,
        outputsSchema: AWSVirtualRouterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVirtualRouterResource =
      createAWSVirtualRouterDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
