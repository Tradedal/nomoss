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
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DomainNameArn: Schema.String.annotate({
    description: "The amazon resource name (ARN) of the domain name resource.",
  }),
  AccessAssociationSource: Schema.String.annotate({
    description: "The source of the domain name access association resource.",
  }),
  AccessAssociationSourceType: Schema.Literal("VPCE").annotate({
    description:
      "The source type of the domain name access association resource.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "An array of arbitrary tags (key-value pairs) to associate with the domainname access association.",
    }),
  ),
});

export type AWSDomainNameAccessAssociationProps =
  typeof AWSDomainNameAccessAssociationPropsSchema.Type;

export const AWSDomainNameAccessAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "domainnameaccessassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DomainNameArn"],
        ["AccessAssociationSource"],
        ["AccessAssociationSourceType"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/DomainNameAccessAssociationArn"],
  });

export const AWSDomainNameAccessAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDomainNameAccessAssociationResourceSchema,
);

export type AWSDomainNameAccessAssociationOutputs =
  typeof AWSDomainNameAccessAssociationOutputsSchema.Type;

export const AWSDomainNameAccessAssociationOutputsSchema = Schema.Struct({
  DomainNameAccessAssociationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The amazon resource name (ARN) of the domain name access association resource.",
    }),
  ),
});

export type AWSDomainNameAccessAssociationRequest =
  typeof AWSDomainNameAccessAssociationRequestSchema.Type;

export const AWSDomainNameAccessAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSDomainNameAccessAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainNameAccessAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("domainnameaccessassociation"),
});

/**
 * The AWSDomainNameAccessAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainNameAccessAssociationResource<
  Props = AWSDomainNameAccessAssociationProps,
> extends ResourceDeclaration<
  typeof AWSDomainNameAccessAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The DomainNameAccessAssociationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainNameAccessAssociationArn() {
    return this.readOutput(
      "DomainNameAccessAssociationArn",
      Schema.requiredKey(
        AWSDomainNameAccessAssociationOutputsSchema.fields
          .DomainNameAccessAssociationArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSDomainNameAccessAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDomainNameAccessAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDomainNameAccessAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainNameAccessAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSDomainNameAccessAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainNameAccessAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainNameAccessAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainNameAccessAssociationResource(fields);
}

/**
 * The AWSDomainNameAccessAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomainNameAccessAssociation = Effect.fn(
  "AWSDomainNameAccessAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainNameAccessAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSDomainNameAccessAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainNameAccessAssociationResourceTypeSchema,
    {
      propsSchema: AWSDomainNameAccessAssociationPropsSchema,
      requestSchema: AWSDomainNameAccessAssociationRequestSchema,
      outputsSchema: AWSDomainNameAccessAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainNameAccessAssociationResource =
    createAWSDomainNameAccessAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
