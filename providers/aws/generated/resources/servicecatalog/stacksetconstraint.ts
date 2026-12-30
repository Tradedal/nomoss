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
  Description: Schema.String.annotate({
    description: "The description of the constraint.",
  }),
  StackInstanceControl: Schema.String.annotate({
    description:
      "Permission to create, update, and delete stack instances. Choose from ALLOWED and NOT_ALLOWED.",
  }),
  AcceptLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: "The language code." }),
  ),
  PortfolioId: Schema.String.annotate({
    description: "The portfolio identifier.",
  }),
  ProductId: Schema.String.annotate({ description: "The product identifier." }),
  RegionList: Schema.Array(Schema.String).annotate({
    description:
      "One or more AWS Regions where the provisioned product will be available.",
  }),
  AdminRole: Schema.String.annotate({ description: "AdminRole ARN." }),
  AccountList: Schema.Array(Schema.String).annotate({
    description:
      "One or more AWS accounts that will have access to the provisioned product.",
  }),
  ExecutionRole: Schema.String.annotate({ description: "ExecutionRole name." }),
});

export type AWSStackSetConstraintProps =
  typeof AWSStackSetConstraintPropsSchema.Type;

export const AWSStackSetConstraintResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "stacksetconstraint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PortfolioId"], ["ProductId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSStackSetConstraintPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStackSetConstraintResourceSchema,
);

export type AWSStackSetConstraintOutputs =
  typeof AWSStackSetConstraintOutputsSchema.Type;

export const AWSStackSetConstraintOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the constraint",
    }),
  ),
});

export type AWSStackSetConstraintRequest =
  typeof AWSStackSetConstraintRequestSchema.Type;

export const AWSStackSetConstraintRequestSchema = ResourceInputProperties;

/**
 * The AWSStackSetConstraintResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStackSetConstraintResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("stacksetconstraint"),
});

/**
 * The AWSStackSetConstraintResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStackSetConstraintResource<
  Props = AWSStackSetConstraintProps,
> extends ResourceDeclaration<
  typeof AWSStackSetConstraintResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSStackSetConstraintOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStackSetConstraintOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSStackSetConstraintOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSStackSetConstraintDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStackSetConstraintDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStackSetConstraintResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStackSetConstraintResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStackSetConstraintResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStackSetConstraintResource(fields);
}

/**
 * The AWSStackSetConstraint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStackSetConstraint = Effect.fn("AWSStackSetConstraint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStackSetConstraintProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSStackSetConstraintPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStackSetConstraintResourceTypeSchema,
      {
        propsSchema: AWSStackSetConstraintPropsSchema,
        requestSchema: AWSStackSetConstraintRequestSchema,
        outputsSchema: AWSStackSetConstraintOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStackSetConstraintResource =
      createAWSStackSetConstraintDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
