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

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  SubnetIds: Schema.Array(Schema.String),
  SubnetGroupName: Schema.optionalKey(Schema.String),
});

export type AWSSubnetGroupProps = typeof AWSSubnetGroupPropsSchema.Type;

export const AWSSubnetGroupResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "dax",
    resource: "subnetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SubnetGroupName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSSubnetGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSubnetGroupResourceSchema,
);

export type AWSSubnetGroupOutputs = typeof AWSSubnetGroupOutputsSchema.Type;

export const AWSSubnetGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSubnetGroupRequest = typeof AWSSubnetGroupRequestSchema.Type;

export const AWSSubnetGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSSubnetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubnetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dax"),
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
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSubnetGroupOutputsSchema.fields.Id),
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
