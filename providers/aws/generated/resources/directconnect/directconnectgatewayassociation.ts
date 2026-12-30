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
  new globalThis.RegExp(
    "^(arn:aws[a-z-]*:directconnect::[0-9]{12}:dx-gateway\\/)?[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^((arn:aws[a-z-]*:ec2:[a-z0-9-]+:[0-9]{12}:(vpn-gateway\\/vgw|transit-gateway\\/tgw))|(vgw|tgw))-[a-zA-Z0-9]{8,32}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-fA-F:.]+\\/[0-9]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Union([
  Schema.String.annotate({
    description: "The ID or ARN of the Direct Connect gateway.",
  }).check(resourcePattern_1),
  Schema.String.annotate({
    description: "The ID or ARN of the Direct Connect gateway.",
  }).check(resourcePattern_1),
]);

const ResourceInputAlternatives_1 = Schema.Union([
  Schema.String.annotate({
    description:
      "The ID or ARN of the virtual private gateway or transit gateway.",
  }).check(resourcePattern_2),
  Schema.String.annotate({
    description:
      "The ID or ARN of the virtual private gateway or transit gateway.",
  }).check(resourcePattern_2),
  Schema.String.annotate({
    description:
      "The ID or ARN of the virtual private gateway or transit gateway.",
  }).check(resourcePattern_2),
]);

const ResourceInputItems = Schema.Array(
  Schema.String.annotate({
    description:
      "A CIDR block for the advertised route. An IPv6 CIDR must use /64 or shorter.",
  }).check(resourcePattern_3),
)
  .annotate({
    description:
      "The Amazon VPC prefixes to advertise to the Direct Connect gateway. This parameter is required when you create an association to a transit gateway.",
  })
  .check(Schema.isMinLength(1), Schema.isUnique());

export type AWSDirectConnectGatewayAssociationProps =
  typeof AWSDirectConnectGatewayAssociationPropsSchema.Type;

export const AWSDirectConnectGatewayAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "directconnect",
    resource: "directconnectgatewayassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["AcceptDirectConnectGatewayAssociationProposalRoleArn"],
        ["AssociatedGatewayId"],
        ["DirectConnectGatewayId"],
      ],
    },
    primaryIdentifier: ["/properties/AssociationId"],
  });

export const AWSDirectConnectGatewayAssociationPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      AcceptDirectConnectGatewayAssociationProposalRoleArn: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the role to accept the Direct Connect Gateway association proposal. Needs directconnect:AcceptDirectConnectGatewayAssociationProposal permissions.",
        }).check(resourcePattern_4),
      ),
      DirectConnectGatewayId: ResourceInputAlternatives,
      AssociatedGatewayId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("vpngateway"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["VPNGatewayId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        ResourceInputAlternatives_1,
      ]),
      AllowedPrefixesToDirectConnectGateway:
        Schema.optionalKey(ResourceInputItems),
    }),
    AWSDirectConnectGatewayAssociationResourceSchema,
  );

export type AWSDirectConnectGatewayAssociationOutputs =
  typeof AWSDirectConnectGatewayAssociationOutputsSchema.Type;

export const AWSDirectConnectGatewayAssociationOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Direct Connect gateway association.",
    }).check(resourcePattern_5),
  ),
});

export type AWSDirectConnectGatewayAssociationRequest =
  typeof AWSDirectConnectGatewayAssociationRequestSchema.Type;

export const AWSDirectConnectGatewayAssociationRequestSchema = Schema.Struct({
  AcceptDirectConnectGatewayAssociationProposalRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the role to accept the Direct Connect Gateway association proposal. Needs directconnect:AcceptDirectConnectGatewayAssociationProposal permissions.",
    }).check(resourcePattern_4),
  ),
  DirectConnectGatewayId: ResourceInputAlternatives,
  AssociatedGatewayId: ResourceInputAlternatives_1,
  AllowedPrefixesToDirectConnectGateway: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDirectConnectGatewayAssociationRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSDirectConnectGatewayAssociationRelationshipIssues = [
  {
    propertyPath: ["DirectConnectGatewayId"],
    sourceType: "AWS::DirectConnect::DirectConnectGateway",
    sourceProperties: [["DirectConnectGatewayId"], ["DirectConnectGatewayArn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["AssociatedGatewayId"],
    sourceType: "AWS::EC2::TransitGateway",
    sourceProperties: [["Id"], ["TransitGatewayArn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSDirectConnectGatewayAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDirectConnectGatewayAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("directconnect"),
    resource: Schema.tag("directconnectgatewayassociation"),
  });

/**
 * The AWSDirectConnectGatewayAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDirectConnectGatewayAssociationResource<
  Props = AWSDirectConnectGatewayAssociationProps,
> extends ResourceDeclaration<
  typeof AWSDirectConnectGatewayAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationId() {
    return this.readOutput(
      "AssociationId",
      Schema.requiredKey(
        AWSDirectConnectGatewayAssociationOutputsSchema.fields.AssociationId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSDirectConnectGatewayAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDirectConnectGatewayAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDirectConnectGatewayAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDirectConnectGatewayAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSDirectConnectGatewayAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDirectConnectGatewayAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDirectConnectGatewayAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDirectConnectGatewayAssociationResource(fields);
}

/**
 * The AWSDirectConnectGatewayAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDirectConnectGatewayAssociation = Effect.fn(
  "AWSDirectConnectGatewayAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDirectConnectGatewayAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSDirectConnectGatewayAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDirectConnectGatewayAssociationResourceTypeSchema,
    {
      propsSchema: AWSDirectConnectGatewayAssociationPropsSchema,
      requestSchema: AWSDirectConnectGatewayAssociationRequestSchema,
      outputsSchema: AWSDirectConnectGatewayAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDirectConnectGatewayAssociationResource =
    createAWSDirectConnectGatewayAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
