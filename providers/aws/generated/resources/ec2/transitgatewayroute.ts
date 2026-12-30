// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSTransitGatewayRouteProps =
  typeof AWSTransitGatewayRoutePropsSchema.Type;

export const AWSTransitGatewayRouteResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewayroute",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["TransitGatewayRouteTableId"],
        ["TransitGatewayAttachmentId"],
        ["DestinationCidrBlock"],
        ["Blackhole"],
      ],
    },
    primaryIdentifier: [
      "/properties/TransitGatewayRouteTableId",
      "/properties/DestinationCidrBlock",
    ],
  });

export const AWSTransitGatewayRoutePropsSchema = annotateResourceSchema(
  Schema.Struct({
    TransitGatewayRouteTableId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("transitgatewayroutetable"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["TransitGatewayRouteTableId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The ID of transit gateway route table.",
      }),
    ]),
    DestinationCidrBlock: Schema.String.annotate({
      description:
        "The CIDR range used for destination matches. Routing decisions are based on the most specific match.",
    }),
    Blackhole: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether to drop traffic that matches this route.",
      }),
    ),
    TransitGatewayAttachmentId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("transitgatewayattachment"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("transitgatewaypeeringattachment"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TransitGatewayAttachmentId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The ID of transit gateway attachment.",
        }),
      ]),
    ),
  }),
  AWSTransitGatewayRouteResourceSchema,
);

export type AWSTransitGatewayRouteOutputs =
  typeof AWSTransitGatewayRouteOutputsSchema.Type;

export const AWSTransitGatewayRouteOutputsSchema = Schema.Struct({
  TransitGatewayRouteTableId: Schema.String.annotate({
    description: "The ID of transit gateway route table.",
  }),
  DestinationCidrBlock: Schema.String.annotate({
    description:
      "The CIDR range used for destination matches. Routing decisions are based on the most specific match.",
  }),
});

export type AWSTransitGatewayRouteRequest =
  typeof AWSTransitGatewayRouteRequestSchema.Type;

export const AWSTransitGatewayRouteRequestSchema = Schema.Struct({
  TransitGatewayRouteTableId: Schema.String.annotate({
    description: "The ID of transit gateway route table.",
  }),
  DestinationCidrBlock: Schema.String.annotate({
    description:
      "The CIDR range used for destination matches. Routing decisions are based on the most specific match.",
  }),
  Blackhole: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether to drop traffic that matches this route.",
    }),
  ),
  TransitGatewayAttachmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of transit gateway attachment.",
    }),
  ),
});

/**
 * The AWSTransitGatewayRouteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("transitgatewayroute"),
});

/**
 * The AWSTransitGatewayRouteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayRouteResource<
  Props = AWSTransitGatewayRouteProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayRouteResourceTypeSchema.Type,
  Props
> {
  /**
   * The TransitGatewayRouteTableId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayRouteTableId() {
    return this.readOutput(
      "TransitGatewayRouteTableId",
      AWSTransitGatewayRouteOutputsSchema.fields.TransitGatewayRouteTableId,
    );
  }
  /**
   * The DestinationCidrBlock getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DestinationCidrBlock() {
    return this.readOutput(
      "DestinationCidrBlock",
      AWSTransitGatewayRouteOutputsSchema.fields.DestinationCidrBlock,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTransitGatewayRouteOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSTransitGatewayRouteOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayRouteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayRouteDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTransitGatewayRouteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayRouteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayRouteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayRouteResource(fields);
}

/**
 * The AWSTransitGatewayRoute function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayRoute = Effect.fn("AWSTransitGatewayRoute")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTransitGatewayRouteProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTransitGatewayRoutePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTransitGatewayRouteResourceTypeSchema,
      {
        propsSchema: AWSTransitGatewayRoutePropsSchema,
        requestSchema: AWSTransitGatewayRouteRequestSchema,
        outputsSchema: AWSTransitGatewayRouteOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTransitGatewayRouteResource =
      createAWSTransitGatewayRouteDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
