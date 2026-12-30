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
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  RouteServerId: Schema.String.annotate({ description: "Route Server ID" }),
  SubnetId: Schema.String.annotate({ description: "Subnet ID" }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

export type AWSRouteServerEndpointProps =
  typeof AWSRouteServerEndpointPropsSchema.Type;

export const AWSRouteServerEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "routeserverendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RouteServerId"], ["SubnetId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSRouteServerEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRouteServerEndpointResourceSchema,
);

export type AWSRouteServerEndpointOutputs =
  typeof AWSRouteServerEndpointOutputsSchema.Type;

export const AWSRouteServerEndpointOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Route Server Endpoint.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Route Server Endpoint.",
    }),
  ),
  EniId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Elastic Network Interface ID owned by the Route Server Endpoint",
    }),
  ),
  EniAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Elastic Network Interface IP address owned by the Route Server Endpoint",
    }),
  ),
  VpcId: Schema.optionalKey(Schema.String.annotate({ description: "VPC ID" })),
});

export type AWSRouteServerEndpointRequest =
  typeof AWSRouteServerEndpointRequestSchema.Type;

export const AWSRouteServerEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSRouteServerEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteServerEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("routeserverendpoint"),
});

/**
 * The AWSRouteServerEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteServerEndpointResource<
  Props = AWSRouteServerEndpointProps,
> extends ResourceDeclaration<
  typeof AWSRouteServerEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRouteServerEndpointOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRouteServerEndpointOutputsSchema.fields.Id),
    );
  }
  /**
   * The EniId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EniId() {
    return this.readOutput(
      "EniId",
      Schema.requiredKey(AWSRouteServerEndpointOutputsSchema.fields.EniId),
    );
  }
  /**
   * The EniAddress getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EniAddress() {
    return this.readOutput(
      "EniAddress",
      Schema.requiredKey(AWSRouteServerEndpointOutputsSchema.fields.EniAddress),
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      Schema.requiredKey(AWSRouteServerEndpointOutputsSchema.fields.VpcId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouteServerEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSRouteServerEndpointOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRouteServerEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteServerEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRouteServerEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteServerEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteServerEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteServerEndpointResource(fields);
}

/**
 * The AWSRouteServerEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRouteServerEndpoint = Effect.fn("AWSRouteServerEndpoint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRouteServerEndpointProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRouteServerEndpointPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRouteServerEndpointResourceTypeSchema,
      {
        propsSchema: AWSRouteServerEndpointPropsSchema,
        requestSchema: AWSRouteServerEndpointRequestSchema,
        outputsSchema: AWSRouteServerEndpointOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRouteServerEndpointResource =
      createAWSRouteServerEndpointDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
