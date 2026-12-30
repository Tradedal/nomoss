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

const VirtualNodeServiceProvider = Schema.Struct({
  VirtualNodeName: Schema.String,
}).annotate({ identifier: "VirtualNodeServiceProvider" });

const VirtualRouterServiceProvider = Schema.Struct({
  VirtualRouterName: Schema.String,
}).annotate({ identifier: "VirtualRouterServiceProvider" });

const VirtualServiceProvider = Schema.Struct({
  VirtualNode: Schema.optionalKey(VirtualNodeServiceProvider),
  VirtualRouter: Schema.optionalKey(VirtualRouterServiceProvider),
}).annotate({ identifier: "VirtualServiceProvider" });

const VirtualServiceSpec = Schema.Struct({
  Provider: Schema.optionalKey(VirtualServiceProvider),
}).annotate({ identifier: "VirtualServiceSpec" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  MeshName: Schema.String,
  MeshOwner: Schema.optionalKey(Schema.String),
  VirtualServiceName: Schema.String,
  Spec: VirtualServiceSpec,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSVirtualServiceProps = typeof AWSVirtualServicePropsSchema.Type;

export const AWSVirtualServiceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appmesh",
    resource: "virtualservice",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MeshName"], ["VirtualServiceName"], ["MeshOwner"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSVirtualServicePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVirtualServiceResourceSchema,
);

export type AWSVirtualServiceOutputs =
  typeof AWSVirtualServiceOutputsSchema.Type;

export const AWSVirtualServiceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  ResourceOwner: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Uid: Schema.optionalKey(Schema.String),
});

export type AWSVirtualServiceRequest =
  typeof AWSVirtualServiceRequestSchema.Type;

export const AWSVirtualServiceRequestSchema = ResourceInputProperties;

/**
 * The AWSVirtualServiceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVirtualServiceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appmesh"),
  resource: Schema.tag("virtualservice"),
});

/**
 * The AWSVirtualServiceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVirtualServiceResource<
  Props = AWSVirtualServiceProps,
> extends ResourceDeclaration<
  typeof AWSVirtualServiceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVirtualServiceOutputsSchema.fields.Id),
    );
  }
  /**
   * The ResourceOwner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceOwner() {
    return this.readOutput(
      "ResourceOwner",
      Schema.requiredKey(AWSVirtualServiceOutputsSchema.fields.ResourceOwner),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSVirtualServiceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Uid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uid() {
    return this.readOutput(
      "Uid",
      Schema.requiredKey(AWSVirtualServiceOutputsSchema.fields.Uid),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVirtualServiceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVirtualServiceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVirtualServiceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVirtualServiceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVirtualServiceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVirtualServiceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVirtualServiceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVirtualServiceResource(fields);
}

/**
 * The AWSVirtualService function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVirtualService = Effect.fn("AWSVirtualService")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVirtualServiceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVirtualServicePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVirtualServiceResourceTypeSchema,
      {
        propsSchema: AWSVirtualServicePropsSchema,
        requestSchema: AWSVirtualServiceRequestSchema,
        outputsSchema: AWSVirtualServiceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVirtualServiceResource =
      createAWSVirtualServiceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
