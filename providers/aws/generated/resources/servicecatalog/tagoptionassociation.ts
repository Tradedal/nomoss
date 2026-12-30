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
  TagOptionId: Schema.optionalKey(
    Schema.String.annotate({ description: "The TagOption identifier." }),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The CloudformationProduct or Portfolio identifier.",
    }),
  ),
});

export type AWSTagOptionAssociationProps =
  typeof AWSTagOptionAssociationPropsSchema.Type;

export const AWSTagOptionAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "tagoptionassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TagOptionId"], ["ResourceId"]],
    },
    primaryIdentifier: ["/properties/TagOptionId", "/properties/ResourceId"],
  });

export const AWSTagOptionAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTagOptionAssociationResourceSchema,
);

export type AWSTagOptionAssociationOutputs =
  typeof AWSTagOptionAssociationOutputsSchema.Type;

export const AWSTagOptionAssociationOutputsSchema = Schema.Struct({
  TagOptionId: Schema.optionalKey(
    Schema.String.annotate({ description: "The TagOption identifier." }),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The CloudformationProduct or Portfolio identifier.",
    }),
  ),
});

export type AWSTagOptionAssociationRequest =
  typeof AWSTagOptionAssociationRequestSchema.Type;

export const AWSTagOptionAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSTagOptionAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTagOptionAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("tagoptionassociation"),
});

/**
 * The AWSTagOptionAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTagOptionAssociationResource<
  Props = AWSTagOptionAssociationProps,
> extends ResourceDeclaration<
  typeof AWSTagOptionAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The TagOptionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TagOptionId() {
    return this.readOutput(
      "TagOptionId",
      Schema.requiredKey(
        AWSTagOptionAssociationOutputsSchema.fields.TagOptionId,
      ),
    );
  }
  /**
   * The ResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceId() {
    return this.readOutput(
      "ResourceId",
      Schema.requiredKey(
        AWSTagOptionAssociationOutputsSchema.fields.ResourceId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTagOptionAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSTagOptionAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTagOptionAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTagOptionAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTagOptionAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTagOptionAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTagOptionAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTagOptionAssociationResource(fields);
}

/**
 * The AWSTagOptionAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTagOptionAssociation = Effect.fn("AWSTagOptionAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTagOptionAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSTagOptionAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTagOptionAssociationResourceTypeSchema,
      {
        propsSchema: AWSTagOptionAssociationPropsSchema,
        requestSchema: AWSTagOptionAssociationRequestSchema,
        outputsSchema: AWSTagOptionAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTagOptionAssociationResource =
      createAWSTagOptionAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
