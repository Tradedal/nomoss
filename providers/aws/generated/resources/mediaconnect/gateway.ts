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

const GatewayNetwork = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the network. This name is used to reference the network and must be unique among networks in this gateway.",
  }),
  CidrBlock: Schema.String.annotate({
    description:
      "A unique IP address range to use for this network. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.",
  }),
}).annotate({
  description: "The network settings for a gateway.",
  identifier: "GatewayNetwork",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the gateway. This name can not be modified after the gateway is created.",
  }),
  EgressCidrBlocks: Schema.Array(Schema.String).annotate({
    description:
      "The range of IP addresses that contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.",
  }),
  Networks: Schema.Array(GatewayNetwork)
    .annotate({ description: "The list of networks in the gateway." })
    .check(Schema.isMinLength(1), Schema.isMaxLength(4)),
});

export type AWSGatewayProps = typeof AWSGatewayPropsSchema.Type;

export const AWSGatewayResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediaconnect",
  resource: "gateway",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["EgressCidrBlocks"], ["Networks"]],
  },
  primaryIdentifier: ["/properties/GatewayArn"],
});

export const AWSGatewayPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGatewayResourceSchema,
);

export type AWSGatewayOutputs = typeof AWSGatewayOutputsSchema.Type;

export const AWSGatewayOutputsSchema = Schema.Struct({
  GatewayArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the gateway.",
    }),
  ),
  GatewayState: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "ACTIVE",
      "UPDATING",
      "ERROR",
      "DELETING",
      "DELETED",
    ]).annotate({ description: "The current status of the gateway." }),
  ),
});

export type AWSGatewayRequest = typeof AWSGatewayRequestSchema.Type;

export const AWSGatewayRequestSchema = ResourceInputProperties;

/**
 * The AWSGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("gateway"),
});

/**
 * The AWSGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGatewayResource<
  Props = AWSGatewayProps,
> extends ResourceDeclaration<typeof AWSGatewayResourceTypeSchema.Type, Props> {
  /**
   * The GatewayArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GatewayArn() {
    return this.readOutput(
      "GatewayArn",
      Schema.requiredKey(AWSGatewayOutputsSchema.fields.GatewayArn),
    );
  }
  /**
   * The GatewayState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GatewayState() {
    return this.readOutput(
      "GatewayState",
      Schema.requiredKey(AWSGatewayOutputsSchema.fields.GatewayState),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGatewayOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGatewayResource(fields);
}

/**
 * The AWSGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGateway = Effect.fn("AWSGateway")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGatewayProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGatewayPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSGatewayResourceTypeSchema,
    {
      propsSchema: AWSGatewayPropsSchema,
      requestSchema: AWSGatewayRequestSchema,
      outputsSchema: AWSGatewayOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSGatewayResource = createAWSGatewayDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
