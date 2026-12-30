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
  Key: Schema.String.annotate({ description: "The tag key." }),
  Value: Schema.String.annotate({ description: "The tag value." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AmazonSideAsn: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The private Autonomous System Number (ASN) for the Amazon side of a BGP session.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Any tags assigned to the virtual private gateway.",
    }),
  ),
  Type: Schema.String.annotate({
    description:
      "The type of VPN connection the virtual private gateway supports.",
  }),
});

export type AWSVPNGatewayProps = typeof AWSVPNGatewayPropsSchema.Type;

export const AWSVPNGatewayResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "vpngateway",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AmazonSideAsn"], ["Type"]],
  },
  primaryIdentifier: ["/properties/VPNGatewayId"],
});

export const AWSVPNGatewayPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVPNGatewayResourceSchema,
);

export type AWSVPNGatewayOutputs = typeof AWSVPNGatewayOutputsSchema.Type;

export const AWSVPNGatewayOutputsSchema = Schema.Struct({
  VPNGatewayId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSVPNGatewayRequest = typeof AWSVPNGatewayRequestSchema.Type;

export const AWSVPNGatewayRequestSchema = ResourceInputProperties;

/**
 * The AWSVPNGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPNGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpngateway"),
});

/**
 * The AWSVPNGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPNGatewayResource<
  Props = AWSVPNGatewayProps,
> extends ResourceDeclaration<
  typeof AWSVPNGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The VPNGatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VPNGatewayId() {
    return this.readOutput(
      "VPNGatewayId",
      Schema.requiredKey(AWSVPNGatewayOutputsSchema.fields.VPNGatewayId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVPNGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVPNGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVPNGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPNGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVPNGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPNGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPNGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPNGatewayResource(fields);
}

/**
 * The AWSVPNGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPNGateway = Effect.fn("AWSVPNGateway")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVPNGatewayProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVPNGatewayPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVPNGatewayResourceTypeSchema,
    {
      propsSchema: AWSVPNGatewayPropsSchema,
      requestSchema: AWSVPNGatewayRequestSchema,
      outputsSchema: AWSVPNGatewayOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVPNGatewayResource = createAWSVPNGatewayDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
