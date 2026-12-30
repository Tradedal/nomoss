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
    "^arn:[a-z-]{3,10}:notifications::[0-9]{12}:configuration\\/[a-z0-9]{27}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  NotificationConfigurationArn: Schema.String.annotate({
    description:
      "ARN identifier of the NotificationConfiguration.\nExample: arn:aws:notifications::123456789012:configuration/a01jes88qxwkbj05xv9c967pgm1",
  }).check(resourcePattern_1),
  OrganizationalUnitId: Schema.String.annotate({
    description: "The ID of the organizational unit.",
  }).check(resourcePattern_2),
});

export type AWSOrganizationalUnitAssociationProps =
  typeof AWSOrganizationalUnitAssociationPropsSchema.Type;

export const AWSOrganizationalUnitAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "notifications",
    resource: "organizationalunitassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["NotificationConfigurationArn"], ["OrganizationalUnitId"]],
    },
    primaryIdentifier: [
      "/properties/NotificationConfigurationArn",
      "/properties/OrganizationalUnitId",
    ],
  });

export const AWSOrganizationalUnitAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSOrganizationalUnitAssociationResourceSchema,
  );

export type AWSOrganizationalUnitAssociationOutputs =
  typeof AWSOrganizationalUnitAssociationOutputsSchema.Type;

export const AWSOrganizationalUnitAssociationOutputsSchema = Schema.Struct({
  NotificationConfigurationArn: Schema.String.annotate({
    description:
      "ARN identifier of the NotificationConfiguration.\nExample: arn:aws:notifications::123456789012:configuration/a01jes88qxwkbj05xv9c967pgm1",
  }).check(resourcePattern_1),
  OrganizationalUnitId: Schema.String.annotate({
    description: "The ID of the organizational unit.",
  }).check(resourcePattern_2),
});

export type AWSOrganizationalUnitAssociationRequest =
  typeof AWSOrganizationalUnitAssociationRequestSchema.Type;

export const AWSOrganizationalUnitAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSOrganizationalUnitAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOrganizationalUnitAssociationResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("notifications"),
    resource: Schema.tag("organizationalunitassociation"),
  },
);

/**
 * The AWSOrganizationalUnitAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOrganizationalUnitAssociationResource<
  Props = AWSOrganizationalUnitAssociationProps,
> extends ResourceDeclaration<
  typeof AWSOrganizationalUnitAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The NotificationConfigurationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NotificationConfigurationArn() {
    return this.readOutput(
      "NotificationConfigurationArn",
      AWSOrganizationalUnitAssociationOutputsSchema.fields
        .NotificationConfigurationArn,
    );
  }
  /**
   * The OrganizationalUnitId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OrganizationalUnitId() {
    return this.readOutput(
      "OrganizationalUnitId",
      AWSOrganizationalUnitAssociationOutputsSchema.fields.OrganizationalUnitId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSOrganizationalUnitAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSOrganizationalUnitAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOrganizationalUnitAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOrganizationalUnitAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSOrganizationalUnitAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOrganizationalUnitAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOrganizationalUnitAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOrganizationalUnitAssociationResource(fields);
}

/**
 * The AWSOrganizationalUnitAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOrganizationalUnitAssociation = Effect.fn(
  "AWSOrganizationalUnitAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOrganizationalUnitAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSOrganizationalUnitAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOrganizationalUnitAssociationResourceTypeSchema,
    {
      propsSchema: AWSOrganizationalUnitAssociationPropsSchema,
      requestSchema: AWSOrganizationalUnitAssociationRequestSchema,
      outputsSchema: AWSOrganizationalUnitAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOrganizationalUnitAssociationResource =
    createAWSOrganizationalUnitAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
