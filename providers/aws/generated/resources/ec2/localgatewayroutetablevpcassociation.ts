// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:.*)", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_1,
    ),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "Tags",
  }),
);

export type AWSLocalGatewayRouteTableVPCAssociationProps =
  typeof AWSLocalGatewayRouteTableVPCAssociationPropsSchema.Type;

export const AWSLocalGatewayRouteTableVPCAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "localgatewayroutetablevpcassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["LocalGatewayRouteTableId"], ["VpcId"]],
    },
    primaryIdentifier: ["/properties/LocalGatewayRouteTableVpcAssociationId"],
  });

export const AWSLocalGatewayRouteTableVPCAssociationPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      LocalGatewayRouteTableId: Schema.String.annotate({
        description: "The ID of the local gateway route table.",
      }),
      VpcId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("vpc"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["VpcId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "The ID of the VPC." }),
      ]),
      Tags: Schema.optionalKey(Tags),
    }),
    AWSLocalGatewayRouteTableVPCAssociationResourceSchema,
  );

export type AWSLocalGatewayRouteTableVPCAssociationOutputs =
  typeof AWSLocalGatewayRouteTableVPCAssociationOutputsSchema.Type;

export const AWSLocalGatewayRouteTableVPCAssociationOutputsSchema =
  Schema.Struct({
    LocalGatewayId: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of the local gateway." }),
    ),
    LocalGatewayRouteTableVpcAssociationId: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of the association." }),
    ),
    State: Schema.optionalKey(
      Schema.String.annotate({ description: "The state of the association." }),
    ),
  });

export type AWSLocalGatewayRouteTableVPCAssociationRequest =
  typeof AWSLocalGatewayRouteTableVPCAssociationRequestSchema.Type;

export const AWSLocalGatewayRouteTableVPCAssociationRequestSchema =
  Schema.Struct({
    LocalGatewayRouteTableId: Schema.String.annotate({
      description: "The ID of the local gateway route table.",
    }),
    VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
    Tags: Schema.optionalKey(Tags),
  });

/**
 * The AWSLocalGatewayRouteTableVPCAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocalGatewayRouteTableVPCAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("localgatewayroutetablevpcassociation"),
  });

/**
 * The AWSLocalGatewayRouteTableVPCAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocalGatewayRouteTableVPCAssociationResource<
  Props = AWSLocalGatewayRouteTableVPCAssociationProps,
> extends ResourceDeclaration<
  typeof AWSLocalGatewayRouteTableVPCAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocalGatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayId() {
    return this.readOutput(
      "LocalGatewayId",
      Schema.requiredKey(
        AWSLocalGatewayRouteTableVPCAssociationOutputsSchema.fields
          .LocalGatewayId,
      ),
    );
  }
  /**
   * The LocalGatewayRouteTableVpcAssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayRouteTableVpcAssociationId() {
    return this.readOutput(
      "LocalGatewayRouteTableVpcAssociationId",
      Schema.requiredKey(
        AWSLocalGatewayRouteTableVPCAssociationOutputsSchema.fields
          .LocalGatewayRouteTableVpcAssociationId,
      ),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(
        AWSLocalGatewayRouteTableVPCAssociationOutputsSchema.fields.State,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSLocalGatewayRouteTableVPCAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLocalGatewayRouteTableVPCAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLocalGatewayRouteTableVPCAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocalGatewayRouteTableVPCAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSLocalGatewayRouteTableVPCAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocalGatewayRouteTableVPCAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocalGatewayRouteTableVPCAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocalGatewayRouteTableVPCAssociationResource(fields);
}

/**
 * The AWSLocalGatewayRouteTableVPCAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocalGatewayRouteTableVPCAssociation = Effect.fn(
  "AWSLocalGatewayRouteTableVPCAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLocalGatewayRouteTableVPCAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSLocalGatewayRouteTableVPCAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLocalGatewayRouteTableVPCAssociationResourceTypeSchema,
    {
      propsSchema: AWSLocalGatewayRouteTableVPCAssociationPropsSchema,
      requestSchema: AWSLocalGatewayRouteTableVPCAssociationRequestSchema,
      outputsSchema: AWSLocalGatewayRouteTableVPCAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLocalGatewayRouteTableVPCAssociationResource =
    createAWSLocalGatewayRouteTableVPCAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
