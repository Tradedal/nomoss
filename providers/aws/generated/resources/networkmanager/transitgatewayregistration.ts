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

export type AWSTransitGatewayRegistrationProps =
  typeof AWSTransitGatewayRegistrationPropsSchema.Type;

export const AWSTransitGatewayRegistrationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkmanager",
    resource: "transitgatewayregistration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GlobalNetworkId"], ["TransitGatewayArn"]],
    },
    primaryIdentifier: [
      "/properties/GlobalNetworkId",
      "/properties/TransitGatewayArn",
    ],
  });

export const AWSTransitGatewayRegistrationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    GlobalNetworkId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("networkmanager"),
            resource: Schema.Literal("globalnetwork"),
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
      Schema.String.annotate({ description: "The ID of the global network." }),
    ]),
    TransitGatewayArn: Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the transit gateway.",
    }),
  }),
  AWSTransitGatewayRegistrationResourceSchema,
);

export type AWSTransitGatewayRegistrationOutputs =
  typeof AWSTransitGatewayRegistrationOutputsSchema.Type;

export const AWSTransitGatewayRegistrationOutputsSchema = Schema.Struct({
  GlobalNetworkId: Schema.String.annotate({
    description: "The ID of the global network.",
  }),
  TransitGatewayArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the transit gateway.",
  }),
});

export type AWSTransitGatewayRegistrationRequest =
  typeof AWSTransitGatewayRegistrationRequestSchema.Type;

export const AWSTransitGatewayRegistrationRequestSchema = Schema.Struct({
  GlobalNetworkId: Schema.String.annotate({
    description: "The ID of the global network.",
  }),
  TransitGatewayArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the transit gateway.",
  }),
});

/**
 * The AWSTransitGatewayRegistrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayRegistrationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("transitgatewayregistration"),
});

/**
 * The AWSTransitGatewayRegistrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayRegistrationResource<
  Props = AWSTransitGatewayRegistrationProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayRegistrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The GlobalNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalNetworkId() {
    return this.readOutput(
      "GlobalNetworkId",
      AWSTransitGatewayRegistrationOutputsSchema.fields.GlobalNetworkId,
    );
  }
  /**
   * The TransitGatewayArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayArn() {
    return this.readOutput(
      "TransitGatewayArn",
      AWSTransitGatewayRegistrationOutputsSchema.fields.TransitGatewayArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTransitGatewayRegistrationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayRegistrationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayRegistrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayRegistrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayRegistrationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayRegistrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayRegistrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayRegistrationResource(fields);
}

/**
 * The AWSTransitGatewayRegistration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayRegistration = Effect.fn(
  "AWSTransitGatewayRegistration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayRegistrationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayRegistrationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayRegistrationResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayRegistrationPropsSchema,
      requestSchema: AWSTransitGatewayRegistrationRequestSchema,
      outputsSchema: AWSTransitGatewayRegistrationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayRegistrationResource =
    createAWSTransitGatewayRegistrationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
