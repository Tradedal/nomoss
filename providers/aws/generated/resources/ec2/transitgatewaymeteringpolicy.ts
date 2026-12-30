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
  TransitGatewayId: Schema.String.annotate({
    description: "The Id of transit gateway",
  }),
  MiddleboxAttachmentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Middle box attachment Ids",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSTransitGatewayMeteringPolicyProps =
  typeof AWSTransitGatewayMeteringPolicyPropsSchema.Type;

export const AWSTransitGatewayMeteringPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewaymeteringpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TransitGatewayId"]],
    },
    primaryIdentifier: ["/properties/TransitGatewayMeteringPolicyId"],
  });

export const AWSTransitGatewayMeteringPolicyPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSTransitGatewayMeteringPolicyResourceSchema,
  );

export type AWSTransitGatewayMeteringPolicyOutputs =
  typeof AWSTransitGatewayMeteringPolicyOutputsSchema.Type;

export const AWSTransitGatewayMeteringPolicyOutputsSchema = Schema.Struct({
  TransitGatewayMeteringPolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Id of the transit gateway metering policy",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "State of the transit gateway metering policy",
    }),
  ),
  UpdateEffectiveAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp at which the latest action performed on the metering policy will become effective",
    }),
  ),
});

export type AWSTransitGatewayMeteringPolicyRequest =
  typeof AWSTransitGatewayMeteringPolicyRequestSchema.Type;

export const AWSTransitGatewayMeteringPolicyRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTransitGatewayMeteringPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayMeteringPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("transitgatewaymeteringpolicy"),
});

/**
 * The AWSTransitGatewayMeteringPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayMeteringPolicyResource<
  Props = AWSTransitGatewayMeteringPolicyProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayMeteringPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The TransitGatewayMeteringPolicyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayMeteringPolicyId() {
    return this.readOutput(
      "TransitGatewayMeteringPolicyId",
      Schema.requiredKey(
        AWSTransitGatewayMeteringPolicyOutputsSchema.fields
          .TransitGatewayMeteringPolicyId,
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
        AWSTransitGatewayMeteringPolicyOutputsSchema.fields.State,
      ),
    );
  }
  /**
   * The UpdateEffectiveAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateEffectiveAt() {
    return this.readOutput(
      "UpdateEffectiveAt",
      Schema.requiredKey(
        AWSTransitGatewayMeteringPolicyOutputsSchema.fields.UpdateEffectiveAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTransitGatewayMeteringPolicyOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayMeteringPolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayMeteringPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayMeteringPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayMeteringPolicyResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayMeteringPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayMeteringPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayMeteringPolicyResource(fields);
}

/**
 * The AWSTransitGatewayMeteringPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayMeteringPolicy = Effect.fn(
  "AWSTransitGatewayMeteringPolicy",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayMeteringPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayMeteringPolicyPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayMeteringPolicyResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayMeteringPolicyPropsSchema,
      requestSchema: AWSTransitGatewayMeteringPolicyRequestSchema,
      outputsSchema: AWSTransitGatewayMeteringPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayMeteringPolicyResource =
    createAWSTransitGatewayMeteringPolicyDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
