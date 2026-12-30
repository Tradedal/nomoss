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
  new globalThis.RegExp(
    "^arn:[a-z-]{3,10}:(chatbot|consoleapp|notifications-contacts):[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z0-9-_.@]+\\/[a-zA-Z0-9/_.@:-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]{3,10}:notifications::([0-9]{12}|):managed-notification-configuration\\/category\\/[a-zA-Z0-9\\-]{3,64}\\/sub-category\\/[a-zA-Z0-9\\-]{3,64}$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  ChannelArn: Schema.String.annotate({
    description:
      "ARN identifier of the channel.\nExample: arn:aws:chatbot::123456789012:chat-configuration/slack-channel/security-ops",
  }).check(resourcePattern_1),
  ManagedNotificationConfigurationArn: Schema.String.annotate({
    description:
      "ARN identifier of the Managed Notification.\nExample: arn:aws:notifications::381491923782:managed-notification-configuration/category/AWS-Health/sub-category/Billing",
  }).check(resourcePattern_2),
});

export type AWSManagedNotificationAdditionalChannelAssociationProps =
  typeof AWSManagedNotificationAdditionalChannelAssociationPropsSchema.Type;

export const AWSManagedNotificationAdditionalChannelAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "notifications",
    resource: "managednotificationadditionalchannelassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ChannelArn"], ["ManagedNotificationConfigurationArn"]],
    },
    primaryIdentifier: [
      "/properties/ChannelArn",
      "/properties/ManagedNotificationConfigurationArn",
    ],
  });

export const AWSManagedNotificationAdditionalChannelAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSManagedNotificationAdditionalChannelAssociationResourceSchema,
  );

export type AWSManagedNotificationAdditionalChannelAssociationOutputs =
  typeof AWSManagedNotificationAdditionalChannelAssociationOutputsSchema.Type;

export const AWSManagedNotificationAdditionalChannelAssociationOutputsSchema =
  Schema.Struct({
    ChannelArn: Schema.String.annotate({
      description:
        "ARN identifier of the channel.\nExample: arn:aws:chatbot::123456789012:chat-configuration/slack-channel/security-ops",
    }).check(resourcePattern_1),
    ManagedNotificationConfigurationArn: Schema.String.annotate({
      description:
        "ARN identifier of the Managed Notification.\nExample: arn:aws:notifications::381491923782:managed-notification-configuration/category/AWS-Health/sub-category/Billing",
    }).check(resourcePattern_2),
  });

export type AWSManagedNotificationAdditionalChannelAssociationRequest =
  typeof AWSManagedNotificationAdditionalChannelAssociationRequestSchema.Type;

export const AWSManagedNotificationAdditionalChannelAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSManagedNotificationAdditionalChannelAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSManagedNotificationAdditionalChannelAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("notifications"),
    resource: Schema.tag("managednotificationadditionalchannelassociation"),
  });

/**
 * The AWSManagedNotificationAdditionalChannelAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSManagedNotificationAdditionalChannelAssociationResource<
  Props = AWSManagedNotificationAdditionalChannelAssociationProps,
> extends ResourceDeclaration<
  typeof AWSManagedNotificationAdditionalChannelAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ChannelArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChannelArn() {
    return this.readOutput(
      "ChannelArn",
      AWSManagedNotificationAdditionalChannelAssociationOutputsSchema.fields
        .ChannelArn,
    );
  }
  /**
   * The ManagedNotificationConfigurationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagedNotificationConfigurationArn() {
    return this.readOutput(
      "ManagedNotificationConfigurationArn",
      AWSManagedNotificationAdditionalChannelAssociationOutputsSchema.fields
        .ManagedNotificationConfigurationArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSManagedNotificationAdditionalChannelAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSManagedNotificationAdditionalChannelAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSManagedNotificationAdditionalChannelAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSManagedNotificationAdditionalChannelAssociationDeclaration<
  Props,
>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSManagedNotificationAdditionalChannelAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSManagedNotificationAdditionalChannelAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () =>
      AWSManagedNotificationAdditionalChannelAssociationResourceTypeSchema.make(
        {},
      ),
    source,
    props,
    binding,
  );
  return new AWSManagedNotificationAdditionalChannelAssociationResource(fields);
}

/**
 * The AWSManagedNotificationAdditionalChannelAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSManagedNotificationAdditionalChannelAssociation = Effect.fn(
  "AWSManagedNotificationAdditionalChannelAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSManagedNotificationAdditionalChannelAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSManagedNotificationAdditionalChannelAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSManagedNotificationAdditionalChannelAssociationResourceTypeSchema,
    {
      propsSchema:
        AWSManagedNotificationAdditionalChannelAssociationPropsSchema,
      requestSchema:
        AWSManagedNotificationAdditionalChannelAssociationRequestSchema,
      outputsSchema:
        AWSManagedNotificationAdditionalChannelAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSManagedNotificationAdditionalChannelAssociationResource =
    createAWSManagedNotificationAdditionalChannelAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
