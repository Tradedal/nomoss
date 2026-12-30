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
  new globalThis.RegExp("\\w+|[a-z0-9]{12}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:\\/applications\\/[a-z0-9]+",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:\\/attribute-groups\\/[a-z0-9]+",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  Application: Schema.String.annotate({
    description: "The name or the Id of the Application.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  AttributeGroup: Schema.String.annotate({
    description: "The name or the Id of the AttributeGroup.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSAttributeGroupAssociationProps =
  typeof AWSAttributeGroupAssociationPropsSchema.Type;

export const AWSAttributeGroupAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalogappregistry",
    resource: "attributegroupassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Application"], ["AttributeGroup"]],
    },
    primaryIdentifier: [
      "/properties/ApplicationArn",
      "/properties/AttributeGroupArn",
    ],
  });

export const AWSAttributeGroupAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAttributeGroupAssociationResourceSchema,
);

export type AWSAttributeGroupAssociationOutputs =
  typeof AWSAttributeGroupAssociationOutputsSchema.Type;

export const AWSAttributeGroupAssociationOutputsSchema = Schema.Struct({
  ApplicationArn: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  AttributeGroupArn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
});

export type AWSAttributeGroupAssociationRequest =
  typeof AWSAttributeGroupAssociationRequestSchema.Type;

export const AWSAttributeGroupAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSAttributeGroupAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAttributeGroupAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalogappregistry"),
  resource: Schema.tag("attributegroupassociation"),
});

/**
 * The AWSAttributeGroupAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAttributeGroupAssociationResource<
  Props = AWSAttributeGroupAssociationProps,
> extends ResourceDeclaration<
  typeof AWSAttributeGroupAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationArn() {
    return this.readOutput(
      "ApplicationArn",
      Schema.requiredKey(
        AWSAttributeGroupAssociationOutputsSchema.fields.ApplicationArn,
      ),
    );
  }
  /**
   * The AttributeGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttributeGroupArn() {
    return this.readOutput(
      "AttributeGroupArn",
      Schema.requiredKey(
        AWSAttributeGroupAssociationOutputsSchema.fields.AttributeGroupArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSAttributeGroupAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSAttributeGroupAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAttributeGroupAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAttributeGroupAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSAttributeGroupAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAttributeGroupAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAttributeGroupAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAttributeGroupAssociationResource(fields);
}

/**
 * The AWSAttributeGroupAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAttributeGroupAssociation = Effect.fn(
  "AWSAttributeGroupAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAttributeGroupAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSAttributeGroupAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAttributeGroupAssociationResourceTypeSchema,
    {
      propsSchema: AWSAttributeGroupAssociationPropsSchema,
      requestSchema: AWSAttributeGroupAssociationRequestSchema,
      outputsSchema: AWSAttributeGroupAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAttributeGroupAssociationResource =
    createAWSAttributeGroupAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
