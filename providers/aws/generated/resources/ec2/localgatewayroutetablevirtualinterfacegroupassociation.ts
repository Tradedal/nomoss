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

const ResourceInputProperties = Schema.Struct({
  LocalGatewayRouteTableId: Schema.String.annotate({
    description: "The ID of the local gateway route table.",
  }),
  LocalGatewayVirtualInterfaceGroupId: Schema.String.annotate({
    description:
      "The ID of the local gateway route table virtual interface group.",
  }),
  Tags: Schema.optionalKey(Tags),
});

export type AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationProps =
  typeof AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationPropsSchema.Type;

export const AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "localgatewayroutetablevirtualinterfacegroupassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["LocalGatewayRouteTableId"],
        ["LocalGatewayVirtualInterfaceGroupId"],
      ],
    },
    primaryIdentifier: [
      "/properties/LocalGatewayRouteTableVirtualInterfaceGroupAssociationId",
    ],
  });

export const AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResourceSchema,
  );

export type AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationOutputs =
  typeof AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationOutputsSchema.Type;

export const AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationOutputsSchema =
  Schema.Struct({
    LocalGatewayRouteTableVirtualInterfaceGroupAssociationId:
      Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of the local gateway route table virtual interface group association.",
        }),
      ),
    LocalGatewayId: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of the local gateway." }),
    ),
    LocalGatewayRouteTableArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ARN of the local gateway route table.",
      }),
    ),
    OwnerId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The owner of the local gateway route table virtual interface group association.",
      }),
    ),
    State: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The state of the local gateway route table virtual interface group association.",
      }),
    ),
  });

export type AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest =
  typeof AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema.Type;

export const AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag(
      "localgatewayroutetablevirtualinterfacegroupassociation",
    ),
  });

/**
 * The AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResource<
  Props = AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationProps,
> extends ResourceDeclaration<
  typeof AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocalGatewayRouteTableVirtualInterfaceGroupAssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayRouteTableVirtualInterfaceGroupAssociationId() {
    return this.readOutput(
      "LocalGatewayRouteTableVirtualInterfaceGroupAssociationId",
      Schema.requiredKey(
        AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationOutputsSchema
          .fields.LocalGatewayRouteTableVirtualInterfaceGroupAssociationId,
      ),
    );
  }
  /**
   * The LocalGatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayId() {
    return this.readOutput(
      "LocalGatewayId",
      Schema.requiredKey(
        AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationOutputsSchema
          .fields.LocalGatewayId,
      ),
    );
  }
  /**
   * The LocalGatewayRouteTableArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayRouteTableArn() {
    return this.readOutput(
      "LocalGatewayRouteTableArn",
      Schema.requiredKey(
        AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationOutputsSchema
          .fields.LocalGatewayRouteTableArn,
      ),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(
        AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationOutputsSchema
          .fields.OwnerId,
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
        AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationOutputsSchema
          .fields.State,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationDeclaration<
  Props,
>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () =>
      AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResourceTypeSchema.make(
        {},
      ),
    source,
    props,
    binding,
  );
  return new AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResource(
    fields,
  );
}

/**
 * The AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociation =
  Effect.fn("AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociation")(
    function* (input: {
      logicalId: string;
      retainOnDelete?: boolean;
      lifecycle?: ResourceLifecycleOptions;
      props: AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationProps;
    }) {
      const graph = yield* ResourceGraphBuilder;
      const props = yield* Schema.decodeEffect(
        AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationPropsSchema,
      )(input.props);
      const declaration = yield* graph.resource({ logicalId: input.logicalId });
      const entity = yield* declaration.registerEntity(
        AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResourceTypeSchema,
        {
          propsSchema:
            AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationPropsSchema,
          requestSchema:
            AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema,
          outputsSchema:
            AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationOutputsSchema,
          props,
          lifecycle: input.lifecycle,
          retainOnDelete: input.retainOnDelete,
        },
      );
      const resource: AWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationResource =
        createAWSLocalGatewayRouteTableVirtualInterfaceGroupAssociationDeclaration(
          entity,
          props,
          declaration.outputs,
        );
      return resource;
    },
  );
