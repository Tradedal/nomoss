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
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the constraint",
    }),
  ),
  AcceptLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: "The language code" }),
  ),
  TagUpdateOnProvisionedProduct: Schema.String.annotate({
    description:
      "ALLOWED or NOT_ALLOWED, to permit or prevent changes to the tags on provisioned instances of the specified portfolio / product combination",
  }),
  PortfolioId: Schema.String.annotate({
    description: "The portfolio identifier",
  }),
  ProductId: Schema.String.annotate({ description: "The product identifier" }),
});

export type AWSResourceUpdateConstraintProps =
  typeof AWSResourceUpdateConstraintPropsSchema.Type;

export const AWSResourceUpdateConstraintResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "resourceupdateconstraint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PortfolioId"], ["ProductId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSResourceUpdateConstraintPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResourceUpdateConstraintResourceSchema,
);

export type AWSResourceUpdateConstraintOutputs =
  typeof AWSResourceUpdateConstraintOutputsSchema.Type;

export const AWSResourceUpdateConstraintOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the constraint",
    }),
  ),
});

export type AWSResourceUpdateConstraintRequest =
  typeof AWSResourceUpdateConstraintRequestSchema.Type;

export const AWSResourceUpdateConstraintRequestSchema = ResourceInputProperties;

/**
 * The AWSResourceUpdateConstraintResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceUpdateConstraintResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("resourceupdateconstraint"),
});

/**
 * The AWSResourceUpdateConstraintResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceUpdateConstraintResource<
  Props = AWSResourceUpdateConstraintProps,
> extends ResourceDeclaration<
  typeof AWSResourceUpdateConstraintResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSResourceUpdateConstraintOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSResourceUpdateConstraintOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSResourceUpdateConstraintOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResourceUpdateConstraintDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceUpdateConstraintDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceUpdateConstraintResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceUpdateConstraintResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceUpdateConstraintResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceUpdateConstraintResource(fields);
}

/**
 * The AWSResourceUpdateConstraint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceUpdateConstraint = Effect.fn(
  "AWSResourceUpdateConstraint",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResourceUpdateConstraintProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSResourceUpdateConstraintPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResourceUpdateConstraintResourceTypeSchema,
    {
      propsSchema: AWSResourceUpdateConstraintPropsSchema,
      requestSchema: AWSResourceUpdateConstraintRequestSchema,
      outputsSchema: AWSResourceUpdateConstraintOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResourceUpdateConstraintResource =
    createAWSResourceUpdateConstraintDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
