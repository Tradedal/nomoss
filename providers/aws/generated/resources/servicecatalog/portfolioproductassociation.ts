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
  SourcePortfolioId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the source portfolio. The source portfolio must be a portfolio imported from a different account than the one creating the association. This account must have previously shared this portfolio with the account creating the association.",
    }),
  ),
  AcceptLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: "The language code." }),
  ),
  PortfolioId: Schema.optionalKey(
    Schema.String.annotate({ description: "The portfolio identifier." }),
  ),
  ProductId: Schema.optionalKey(
    Schema.String.annotate({ description: "The product identifier." }),
  ),
});

export type AWSPortfolioProductAssociationProps =
  typeof AWSPortfolioProductAssociationPropsSchema.Type;

export const AWSPortfolioProductAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "portfolioproductassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["SourcePortfolioId"],
        ["AcceptLanguage"],
        ["PortfolioId"],
        ["ProductId"],
      ],
    },
    primaryIdentifier: ["/properties/PortfolioId", "/properties/ProductId"],
  });

export const AWSPortfolioProductAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPortfolioProductAssociationResourceSchema,
);

export type AWSPortfolioProductAssociationOutputs =
  typeof AWSPortfolioProductAssociationOutputsSchema.Type;

export const AWSPortfolioProductAssociationOutputsSchema = Schema.Struct({
  PortfolioId: Schema.optionalKey(
    Schema.String.annotate({ description: "The portfolio identifier." }),
  ),
  ProductId: Schema.optionalKey(
    Schema.String.annotate({ description: "The product identifier." }),
  ),
});

export type AWSPortfolioProductAssociationRequest =
  typeof AWSPortfolioProductAssociationRequestSchema.Type;

export const AWSPortfolioProductAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSPortfolioProductAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPortfolioProductAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("portfolioproductassociation"),
});

/**
 * The AWSPortfolioProductAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPortfolioProductAssociationResource<
  Props = AWSPortfolioProductAssociationProps,
> extends ResourceDeclaration<
  typeof AWSPortfolioProductAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The PortfolioId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortfolioId() {
    return this.readOutput(
      "PortfolioId",
      Schema.requiredKey(
        AWSPortfolioProductAssociationOutputsSchema.fields.PortfolioId,
      ),
    );
  }
  /**
   * The ProductId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductId() {
    return this.readOutput(
      "ProductId",
      Schema.requiredKey(
        AWSPortfolioProductAssociationOutputsSchema.fields.ProductId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSPortfolioProductAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPortfolioProductAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPortfolioProductAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPortfolioProductAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSPortfolioProductAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPortfolioProductAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPortfolioProductAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPortfolioProductAssociationResource(fields);
}

/**
 * The AWSPortfolioProductAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPortfolioProductAssociation = Effect.fn(
  "AWSPortfolioProductAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPortfolioProductAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSPortfolioProductAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPortfolioProductAssociationResourceTypeSchema,
    {
      propsSchema: AWSPortfolioProductAssociationPropsSchema,
      requestSchema: AWSPortfolioProductAssociationRequestSchema,
      outputsSchema: AWSPortfolioProductAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPortfolioProductAssociationResource =
    createAWSPortfolioProductAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
