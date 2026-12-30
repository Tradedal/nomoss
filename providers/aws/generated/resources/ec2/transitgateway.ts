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
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DefaultRouteTablePropagation: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  AutoAcceptSharedAttachments: Schema.optionalKey(Schema.String),
  DefaultRouteTableAssociation: Schema.optionalKey(Schema.String),
  VpnEcmpSupport: Schema.optionalKey(Schema.String),
  DnsSupport: Schema.optionalKey(Schema.String),
  SecurityGroupReferencingSupport: Schema.optionalKey(Schema.String),
  MulticastSupport: Schema.optionalKey(Schema.String),
  AmazonSideAsn: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  TransitGatewayCidrBlocks: Schema.optionalKey(Schema.Array(Schema.String)),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  AssociationDefaultRouteTableId: Schema.optionalKey(Schema.String),
  PropagationDefaultRouteTableId: Schema.optionalKey(Schema.String),
  EncryptionSupport: Schema.optionalKey(Schema.Literals(["disable", "enable"])),
});

export type AWSTransitGatewayProps = typeof AWSTransitGatewayPropsSchema.Type;

export const AWSTransitGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgateway",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AmazonSideAsn"], ["MulticastSupport"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSTransitGatewayPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTransitGatewayResourceSchema,
);

export type AWSTransitGatewayOutputs =
  typeof AWSTransitGatewayOutputsSchema.Type;

export const AWSTransitGatewayOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  TransitGatewayArn: Schema.optionalKey(Schema.String),
  EncryptionSupportState: Schema.optionalKey(Schema.String),
});

export type AWSTransitGatewayRequest =
  typeof AWSTransitGatewayRequestSchema.Type;

export const AWSTransitGatewayRequestSchema = ResourceInputProperties;

/**
 * The AWSTransitGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("transitgateway"),
});

/**
 * The AWSTransitGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayResource<
  Props = AWSTransitGatewayProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTransitGatewayOutputsSchema.fields.Id),
    );
  }
  /**
   * The TransitGatewayArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayArn() {
    return this.readOutput(
      "TransitGatewayArn",
      Schema.requiredKey(
        AWSTransitGatewayOutputsSchema.fields.TransitGatewayArn,
      ),
    );
  }
  /**
   * The EncryptionSupportState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EncryptionSupportState() {
    return this.readOutput(
      "EncryptionSupportState",
      Schema.requiredKey(
        AWSTransitGatewayOutputsSchema.fields.EncryptionSupportState,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTransitGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTransitGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTransitGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTransitGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayResource(fields);
}

/**
 * The AWSTransitGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGateway = Effect.fn("AWSTransitGateway")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTransitGatewayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTransitGatewayPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTransitGatewayResourceTypeSchema,
      {
        propsSchema: AWSTransitGatewayPropsSchema,
        requestSchema: AWSTransitGatewayRequestSchema,
        outputsSchema: AWSTransitGatewayOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTransitGatewayResource =
      createAWSTransitGatewayDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
