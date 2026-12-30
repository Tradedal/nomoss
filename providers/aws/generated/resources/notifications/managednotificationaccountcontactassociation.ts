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
    "^arn:[a-z-]{3,10}:notifications::([0-9]{12}|):managed-notification-configuration\\/category\\/[a-zA-Z0-9\\-]{3,64}\\/sub-category\\/[a-zA-Z0-9\\-]{3,64}$",
    "u",
  ),
);

const ManagedNotificationConfigurationArn = Schema.String.annotate({
  description:
    "The managed notification configuration ARN, against which the account contact association will be created",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:[a-z-]{3,10}:notifications::([0-9]{12}|):managed-notification-configuration\\/category\\/[a-zA-Z0-9\\-]{3,64}\\/sub-category\\/[a-zA-Z0-9\\-]{3,64}$",
    identifier: "ManagedNotificationConfigurationArn",
  }),
);

const ContactIdentifier = Schema.Literals([
  "ACCOUNT_PRIMARY",
  "ACCOUNT_ALTERNATE_SECURITY",
  "ACCOUNT_ALTERNATE_OPERATIONS",
  "ACCOUNT_ALTERNATE_BILLING",
]).annotate({
  description: "This unique identifier for Contact",
  identifier: "ContactIdentifier",
});

const ResourceInputProperties = Schema.Struct({
  ManagedNotificationConfigurationArn: ManagedNotificationConfigurationArn,
  ContactIdentifier: ContactIdentifier,
});

export type AWSManagedNotificationAccountContactAssociationProps =
  typeof AWSManagedNotificationAccountContactAssociationPropsSchema.Type;

export const AWSManagedNotificationAccountContactAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "notifications",
    resource: "managednotificationaccountcontactassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ManagedNotificationConfigurationArn"],
        ["ContactIdentifier"],
      ],
    },
    primaryIdentifier: [
      "/properties/ManagedNotificationConfigurationArn",
      "/properties/ContactIdentifier",
    ],
  });

export const AWSManagedNotificationAccountContactAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSManagedNotificationAccountContactAssociationResourceSchema,
  );

export type AWSManagedNotificationAccountContactAssociationOutputs =
  typeof AWSManagedNotificationAccountContactAssociationOutputsSchema.Type;

export const AWSManagedNotificationAccountContactAssociationOutputsSchema =
  Schema.Struct({
    ManagedNotificationConfigurationArn: ManagedNotificationConfigurationArn,
    ContactIdentifier: ContactIdentifier,
  });

export type AWSManagedNotificationAccountContactAssociationRequest =
  typeof AWSManagedNotificationAccountContactAssociationRequestSchema.Type;

export const AWSManagedNotificationAccountContactAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSManagedNotificationAccountContactAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSManagedNotificationAccountContactAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("notifications"),
    resource: Schema.tag("managednotificationaccountcontactassociation"),
  });

/**
 * The AWSManagedNotificationAccountContactAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSManagedNotificationAccountContactAssociationResource<
  Props = AWSManagedNotificationAccountContactAssociationProps,
> extends ResourceDeclaration<
  typeof AWSManagedNotificationAccountContactAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ManagedNotificationConfigurationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagedNotificationConfigurationArn() {
    return this.readOutput(
      "ManagedNotificationConfigurationArn",
      AWSManagedNotificationAccountContactAssociationOutputsSchema.fields
        .ManagedNotificationConfigurationArn,
    );
  }
  /**
   * The ContactIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ContactIdentifier() {
    return this.readOutput(
      "ContactIdentifier",
      AWSManagedNotificationAccountContactAssociationOutputsSchema.fields
        .ContactIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSManagedNotificationAccountContactAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSManagedNotificationAccountContactAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSManagedNotificationAccountContactAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSManagedNotificationAccountContactAssociationDeclaration<
  Props,
>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSManagedNotificationAccountContactAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSManagedNotificationAccountContactAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () =>
      AWSManagedNotificationAccountContactAssociationResourceTypeSchema.make(
        {},
      ),
    source,
    props,
    binding,
  );
  return new AWSManagedNotificationAccountContactAssociationResource(fields);
}

/**
 * The AWSManagedNotificationAccountContactAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSManagedNotificationAccountContactAssociation = Effect.fn(
  "AWSManagedNotificationAccountContactAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSManagedNotificationAccountContactAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSManagedNotificationAccountContactAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSManagedNotificationAccountContactAssociationResourceTypeSchema,
    {
      propsSchema: AWSManagedNotificationAccountContactAssociationPropsSchema,
      requestSchema:
        AWSManagedNotificationAccountContactAssociationRequestSchema,
      outputsSchema:
        AWSManagedNotificationAccountContactAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSManagedNotificationAccountContactAssociationResource =
    createAWSManagedNotificationAccountContactAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
