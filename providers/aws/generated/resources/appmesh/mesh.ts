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

const EgressFilter = Schema.Struct({ Type: Schema.String }).annotate({
  identifier: "EgressFilter",
});

const MeshServiceDiscovery = Schema.Struct({
  IpPreference: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MeshServiceDiscovery" });

const MeshSpec = Schema.Struct({
  EgressFilter: Schema.optionalKey(EgressFilter),
  ServiceDiscovery: Schema.optionalKey(MeshServiceDiscovery),
}).annotate({ identifier: "MeshSpec" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  MeshName: Schema.optionalKey(Schema.String),
  Spec: Schema.optionalKey(MeshSpec),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSMeshProps = typeof AWSMeshPropsSchema.Type;

export const AWSMeshResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appmesh",
  resource: "mesh",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["MeshName"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSMeshPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMeshResourceSchema,
);

export type AWSMeshOutputs = typeof AWSMeshOutputsSchema.Type;

export const AWSMeshOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  ResourceOwner: Schema.optionalKey(Schema.String),
  MeshOwner: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Uid: Schema.optionalKey(Schema.String),
});

export type AWSMeshRequest = typeof AWSMeshRequestSchema.Type;

export const AWSMeshRequestSchema = ResourceInputProperties;

/**
 * The AWSMeshResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMeshResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appmesh"),
  resource: Schema.tag("mesh"),
});

/**
 * The AWSMeshResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMeshResource<Props = AWSMeshProps> extends ResourceDeclaration<
  typeof AWSMeshResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSMeshOutputsSchema.fields.Id),
    );
  }
  /**
   * The ResourceOwner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceOwner() {
    return this.readOutput(
      "ResourceOwner",
      Schema.requiredKey(AWSMeshOutputsSchema.fields.ResourceOwner),
    );
  }
  /**
   * The MeshOwner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MeshOwner() {
    return this.readOutput(
      "MeshOwner",
      Schema.requiredKey(AWSMeshOutputsSchema.fields.MeshOwner),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMeshOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Uid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uid() {
    return this.readOutput(
      "Uid",
      Schema.requiredKey(AWSMeshOutputsSchema.fields.Uid),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMeshOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSMeshOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMeshDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMeshDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSMeshResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMeshResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMeshResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMeshResource(fields);
}

/**
 * The AWSMesh function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMesh = Effect.fn("AWSMesh")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMeshProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMeshPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSMeshResourceTypeSchema, {
    propsSchema: AWSMeshPropsSchema,
    requestSchema: AWSMeshRequestSchema,
    outputsSchema: AWSMeshOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSMeshResource = createAWSMeshDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
