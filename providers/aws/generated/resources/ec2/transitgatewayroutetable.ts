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

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description: "The value of the associated tag key-value pair",
  }),
  Key: Schema.String.annotate({
    description: "The key of the associated tag key-value pair",
  }),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description:
    "Tags are composed of a Key/Value pair. You can use tags to categorize and track each parameter group. The tag value null is permitted.",
});

export type AWSTransitGatewayRouteTableProps =
  typeof AWSTransitGatewayRouteTablePropsSchema.Type;

export const AWSTransitGatewayRouteTableResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewayroutetable",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TransitGatewayId"]],
    },
    primaryIdentifier: ["/properties/TransitGatewayRouteTableId"],
  });

export const AWSTransitGatewayRouteTablePropsSchema = annotateResourceSchema(
  Schema.Struct({
    TransitGatewayId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("transitgateway"),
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
      ]),
      Schema.String.annotate({ description: "The ID of the transit gateway." }),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSTransitGatewayRouteTableResourceSchema,
);

export type AWSTransitGatewayRouteTableOutputs =
  typeof AWSTransitGatewayRouteTableOutputsSchema.Type;

export const AWSTransitGatewayRouteTableOutputsSchema = Schema.Struct({
  TransitGatewayRouteTableId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Transit Gateway Route Table primary identifier",
    }),
  ),
});

export type AWSTransitGatewayRouteTableRequest =
  typeof AWSTransitGatewayRouteTableRequestSchema.Type;

export const AWSTransitGatewayRouteTableRequestSchema = Schema.Struct({
  TransitGatewayId: Schema.String.annotate({
    description: "The ID of the transit gateway.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSTransitGatewayRouteTableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayRouteTableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("transitgatewayroutetable"),
});

/**
 * The AWSTransitGatewayRouteTableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayRouteTableResource<
  Props = AWSTransitGatewayRouteTableProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayRouteTableResourceTypeSchema.Type,
  Props
> {
  /**
   * The TransitGatewayRouteTableId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayRouteTableId() {
    return this.readOutput(
      "TransitGatewayRouteTableId",
      Schema.requiredKey(
        AWSTransitGatewayRouteTableOutputsSchema.fields
          .TransitGatewayRouteTableId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTransitGatewayRouteTableOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayRouteTableOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayRouteTableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayRouteTableDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTransitGatewayRouteTableResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayRouteTableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayRouteTableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayRouteTableResource(fields);
}

/**
 * The AWSTransitGatewayRouteTable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayRouteTable = Effect.fn(
  "AWSTransitGatewayRouteTable",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayRouteTableProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayRouteTablePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayRouteTableResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayRouteTablePropsSchema,
      requestSchema: AWSTransitGatewayRouteTableRequestSchema,
      outputsSchema: AWSTransitGatewayRouteTableOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayRouteTableResource =
    createAWSTransitGatewayRouteTableDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
