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
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key of the tag. Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with aws:.",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of the tag. Constraints: Tag values are case-sensitive and accept a maximum of 255 Unicode characters.",
    }),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "The tags for the attachment.",
});

const TransitGatewayConnectOptions = Schema.Struct({
  Protocol: Schema.optionalKey(
    Schema.String.annotate({ description: "The tunnel protocol." }),
  ),
}).annotate({ identifier: "TransitGatewayConnectOptions" });

export type AWSTransitGatewayConnectProps =
  typeof AWSTransitGatewayConnectPropsSchema.Type;

export const AWSTransitGatewayConnectResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewayconnect",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TransportTransitGatewayAttachmentId"], ["Options"]],
    },
    primaryIdentifier: ["/properties/TransitGatewayAttachmentId"],
  });

export const AWSTransitGatewayConnectPropsSchema = annotateResourceSchema(
  Schema.Struct({
    TransportTransitGatewayAttachmentId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("transitgatewayvpcattachment"),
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
      Schema.String.annotate({
        description:
          "The ID of the attachment from which the Connect attachment was created.",
      }),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
    Options: TransitGatewayConnectOptions,
  }),
  AWSTransitGatewayConnectResourceSchema,
);

export type AWSTransitGatewayConnectOutputs =
  typeof AWSTransitGatewayConnectOutputsSchema.Type;

export const AWSTransitGatewayConnectOutputsSchema = Schema.Struct({
  TransitGatewayAttachmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Connect attachment.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "The state of the attachment." }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The creation time." }),
  ),
  TransitGatewayId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the transit gateway." }),
  ),
});

export type AWSTransitGatewayConnectRequest =
  typeof AWSTransitGatewayConnectRequestSchema.Type;

export const AWSTransitGatewayConnectRequestSchema = Schema.Struct({
  TransportTransitGatewayAttachmentId: Schema.String.annotate({
    description:
      "The ID of the attachment from which the Connect attachment was created.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
  Options: TransitGatewayConnectOptions,
});

/**
 * The AWSTransitGatewayConnectResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayConnectResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("transitgatewayconnect"),
});

/**
 * The AWSTransitGatewayConnectResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayConnectResource<
  Props = AWSTransitGatewayConnectProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayConnectResourceTypeSchema.Type,
  Props
> {
  /**
   * The TransitGatewayAttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayAttachmentId() {
    return this.readOutput(
      "TransitGatewayAttachmentId",
      Schema.requiredKey(
        AWSTransitGatewayConnectOutputsSchema.fields.TransitGatewayAttachmentId,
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
      Schema.requiredKey(AWSTransitGatewayConnectOutputsSchema.fields.State),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSTransitGatewayConnectOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The TransitGatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayId() {
    return this.readOutput(
      "TransitGatewayId",
      Schema.requiredKey(
        AWSTransitGatewayConnectOutputsSchema.fields.TransitGatewayId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTransitGatewayConnectOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayConnectOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayConnectDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayConnectDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTransitGatewayConnectResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayConnectResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayConnectResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayConnectResource(fields);
}

/**
 * The AWSTransitGatewayConnect function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayConnect = Effect.fn("AWSTransitGatewayConnect")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTransitGatewayConnectProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSTransitGatewayConnectPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTransitGatewayConnectResourceTypeSchema,
      {
        propsSchema: AWSTransitGatewayConnectPropsSchema,
        requestSchema: AWSTransitGatewayConnectRequestSchema,
        outputsSchema: AWSTransitGatewayConnectOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTransitGatewayConnectResource =
      createAWSTransitGatewayConnectDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
