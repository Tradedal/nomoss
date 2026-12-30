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
      description: "The description of the constraint.",
    }),
  ),
  AcceptLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: "The language code." }),
  ),
  PortfolioId: Schema.String.annotate({
    description: "The portfolio identifier.",
  }),
  ProductId: Schema.String.annotate({ description: "The product identifier." }),
  Rules: Schema.String.annotate({
    description: "A json encoded string of the template constraint rules",
  }),
});

export type AWSLaunchTemplateConstraintProps =
  typeof AWSLaunchTemplateConstraintPropsSchema.Type;

export const AWSLaunchTemplateConstraintResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "launchtemplateconstraint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PortfolioId"], ["ProductId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSLaunchTemplateConstraintPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLaunchTemplateConstraintResourceSchema,
);

export type AWSLaunchTemplateConstraintOutputs =
  typeof AWSLaunchTemplateConstraintOutputsSchema.Type;

export const AWSLaunchTemplateConstraintOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the constraint",
    }),
  ),
});

export type AWSLaunchTemplateConstraintRequest =
  typeof AWSLaunchTemplateConstraintRequestSchema.Type;

export const AWSLaunchTemplateConstraintRequestSchema = ResourceInputProperties;

/**
 * The AWSLaunchTemplateConstraintResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLaunchTemplateConstraintResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("launchtemplateconstraint"),
});

/**
 * The AWSLaunchTemplateConstraintResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLaunchTemplateConstraintResource<
  Props = AWSLaunchTemplateConstraintProps,
> extends ResourceDeclaration<
  typeof AWSLaunchTemplateConstraintResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSLaunchTemplateConstraintOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSLaunchTemplateConstraintOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLaunchTemplateConstraintOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLaunchTemplateConstraintDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLaunchTemplateConstraintDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLaunchTemplateConstraintResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLaunchTemplateConstraintResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLaunchTemplateConstraintResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLaunchTemplateConstraintResource(fields);
}

/**
 * The AWSLaunchTemplateConstraint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLaunchTemplateConstraint = Effect.fn(
  "AWSLaunchTemplateConstraint",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLaunchTemplateConstraintProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSLaunchTemplateConstraintPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLaunchTemplateConstraintResourceTypeSchema,
    {
      propsSchema: AWSLaunchTemplateConstraintPropsSchema,
      requestSchema: AWSLaunchTemplateConstraintRequestSchema,
      outputsSchema: AWSLaunchTemplateConstraintOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLaunchTemplateConstraintResource =
    createAWSLaunchTemplateConstraintDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
