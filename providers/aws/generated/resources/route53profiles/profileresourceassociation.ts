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

const ResourceInputProperties = Schema.Struct({
  ProfileId: Schema.String.annotate({
    description:
      "The ID of the  profile that you associated the resource to that is specified by ResourceArn.",
  }),
  Name: Schema.String.annotate({
    description:
      "The name of an association between the  Profile and resource.",
  }),
  ResourceArn: Schema.String.annotate({
    description: "The arn of the resource that you associated to the  Profile.",
  }),
  ResourceProperties: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A JSON-formatted string with key-value pairs specifying the properties of the associated resource.",
    }),
  ),
});

export type AWSProfileResourceAssociationProps =
  typeof AWSProfileResourceAssociationPropsSchema.Type;

export const AWSProfileResourceAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53profiles",
    resource: "profileresourceassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ProfileId"], ["Name"], ["ResourceArn"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSProfileResourceAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProfileResourceAssociationResourceSchema,
);

export type AWSProfileResourceAssociationOutputs =
  typeof AWSProfileResourceAssociationOutputsSchema.Type;

export const AWSProfileResourceAssociationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Primary Identifier for  Profile Resource Association",
    }),
  ),
  ResourceType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of the resource associated to the  Profile.",
    }),
  ),
});

export type AWSProfileResourceAssociationRequest =
  typeof AWSProfileResourceAssociationRequestSchema.Type;

export const AWSProfileResourceAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSProfileResourceAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProfileResourceAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53profiles"),
  resource: Schema.tag("profileresourceassociation"),
});

/**
 * The AWSProfileResourceAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProfileResourceAssociationResource<
  Props = AWSProfileResourceAssociationProps,
> extends ResourceDeclaration<
  typeof AWSProfileResourceAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSProfileResourceAssociationOutputsSchema.fields.Id),
    );
  }
  /**
   * The ResourceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceType() {
    return this.readOutput(
      "ResourceType",
      Schema.requiredKey(
        AWSProfileResourceAssociationOutputsSchema.fields.ResourceType,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSProfileResourceAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSProfileResourceAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSProfileResourceAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProfileResourceAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSProfileResourceAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProfileResourceAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProfileResourceAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProfileResourceAssociationResource(fields);
}

/**
 * The AWSProfileResourceAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProfileResourceAssociation = Effect.fn(
  "AWSProfileResourceAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProfileResourceAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSProfileResourceAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProfileResourceAssociationResourceTypeSchema,
    {
      propsSchema: AWSProfileResourceAssociationPropsSchema,
      requestSchema: AWSProfileResourceAssociationRequestSchema,
      outputsSchema: AWSProfileResourceAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProfileResourceAssociationResource =
    createAWSProfileResourceAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
