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
    "^arn:[a-z-]{3,10}:notifications::[0-9]{12}:configuration\\/[a-z0-9]{27}$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  Arn: Schema.String.annotate({
    description:
      "ARN identifier of the channel.\nExample: arn:aws:chatbot::123456789012:chat-configuration/slack-channel/security-ops",
  }).check(resourcePattern_1),
  NotificationConfigurationArn: Schema.String.annotate({
    description:
      "ARN identifier of the NotificationConfiguration.\nExample: arn:aws:notifications::123456789012:configuration/a01jes88qxwkbj05xv9c967pgm1",
  }).check(resourcePattern_2),
});

export type AWSChannelAssociationProps =
  typeof AWSChannelAssociationPropsSchema.Type;

export const AWSChannelAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "notifications",
    resource: "channelassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Arn"], ["NotificationConfigurationArn"]],
    },
    primaryIdentifier: [
      "/properties/Arn",
      "/properties/NotificationConfigurationArn",
    ],
  });

export const AWSChannelAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSChannelAssociationResourceSchema,
);

export type AWSChannelAssociationOutputs =
  typeof AWSChannelAssociationOutputsSchema.Type;

export const AWSChannelAssociationOutputsSchema = Schema.Struct({
  Arn: Schema.String.annotate({
    description:
      "ARN identifier of the channel.\nExample: arn:aws:chatbot::123456789012:chat-configuration/slack-channel/security-ops",
  }).check(resourcePattern_1),
  NotificationConfigurationArn: Schema.String.annotate({
    description:
      "ARN identifier of the NotificationConfiguration.\nExample: arn:aws:notifications::123456789012:configuration/a01jes88qxwkbj05xv9c967pgm1",
  }).check(resourcePattern_2),
});

export type AWSChannelAssociationRequest =
  typeof AWSChannelAssociationRequestSchema.Type;

export const AWSChannelAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSChannelAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSChannelAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("notifications"),
  resource: Schema.tag("channelassociation"),
});

/**
 * The AWSChannelAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSChannelAssociationResource<
  Props = AWSChannelAssociationProps,
> extends ResourceDeclaration<
  typeof AWSChannelAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      AWSChannelAssociationOutputsSchema.fields.Arn,
    );
  }
  /**
   * The NotificationConfigurationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NotificationConfigurationArn() {
    return this.readOutput(
      "NotificationConfigurationArn",
      AWSChannelAssociationOutputsSchema.fields.NotificationConfigurationArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSChannelAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSChannelAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSChannelAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSChannelAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSChannelAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSChannelAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSChannelAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSChannelAssociationResource(fields);
}

/**
 * The AWSChannelAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSChannelAssociation = Effect.fn("AWSChannelAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSChannelAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSChannelAssociationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSChannelAssociationResourceTypeSchema,
      {
        propsSchema: AWSChannelAssociationPropsSchema,
        requestSchema: AWSChannelAssociationRequestSchema,
        outputsSchema: AWSChannelAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSChannelAssociationResource =
      createAWSChannelAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
