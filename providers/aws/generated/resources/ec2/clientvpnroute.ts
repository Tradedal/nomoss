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
  ClientVpnEndpointId: Schema.String,
  TargetVpcSubnetId: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  DestinationCidrBlock: Schema.String,
});

export type AWSClientVpnRouteProps = typeof AWSClientVpnRoutePropsSchema.Type;

export const AWSClientVpnRouteResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "clientvpnroute",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ClientVpnEndpointId"],
        ["DestinationCidrBlock"],
        ["Description"],
        ["TargetVpcSubnetId"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSClientVpnRoutePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSClientVpnRouteResourceSchema,
);

export type AWSClientVpnRouteOutputs =
  typeof AWSClientVpnRouteOutputsSchema.Type;

export const AWSClientVpnRouteOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSClientVpnRouteRequest =
  typeof AWSClientVpnRouteRequestSchema.Type;

export const AWSClientVpnRouteRequestSchema = ResourceInputProperties;

/**
 * The AWSClientVpnRouteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClientVpnRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("clientvpnroute"),
});

/**
 * The AWSClientVpnRouteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClientVpnRouteResource<
  Props = AWSClientVpnRouteProps,
> extends ResourceDeclaration<
  typeof AWSClientVpnRouteResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSClientVpnRouteOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClientVpnRouteOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSClientVpnRouteOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClientVpnRouteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClientVpnRouteDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClientVpnRouteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClientVpnRouteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClientVpnRouteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClientVpnRouteResource(fields);
}

/**
 * The AWSClientVpnRoute function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClientVpnRoute = Effect.fn("AWSClientVpnRoute")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSClientVpnRouteProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSClientVpnRoutePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSClientVpnRouteResourceTypeSchema,
      {
        propsSchema: AWSClientVpnRoutePropsSchema,
        requestSchema: AWSClientVpnRouteRequestSchema,
        outputsSchema: AWSClientVpnRouteOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSClientVpnRouteResource =
      createAWSClientVpnRouteDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
