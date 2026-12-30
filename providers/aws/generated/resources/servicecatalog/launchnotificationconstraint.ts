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
  Description: Schema.optionalKey(Schema.String),
  NotificationArns: Schema.Array(Schema.String),
  AcceptLanguage: Schema.optionalKey(Schema.String),
  PortfolioId: Schema.String,
  ProductId: Schema.String,
});

export type AWSLaunchNotificationConstraintProps =
  typeof AWSLaunchNotificationConstraintPropsSchema.Type;

export const AWSLaunchNotificationConstraintResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "launchnotificationconstraint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PortfolioId"], ["ProductId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSLaunchNotificationConstraintPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSLaunchNotificationConstraintResourceSchema,
  );

export type AWSLaunchNotificationConstraintOutputs =
  typeof AWSLaunchNotificationConstraintOutputsSchema.Type;

export const AWSLaunchNotificationConstraintOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the constraint",
    }),
  ),
});

export type AWSLaunchNotificationConstraintRequest =
  typeof AWSLaunchNotificationConstraintRequestSchema.Type;

export const AWSLaunchNotificationConstraintRequestSchema =
  ResourceInputProperties;

/**
 * The AWSLaunchNotificationConstraintResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLaunchNotificationConstraintResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("launchnotificationconstraint"),
});

/**
 * The AWSLaunchNotificationConstraintResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLaunchNotificationConstraintResource<
  Props = AWSLaunchNotificationConstraintProps,
> extends ResourceDeclaration<
  typeof AWSLaunchNotificationConstraintResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSLaunchNotificationConstraintOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSLaunchNotificationConstraintOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLaunchNotificationConstraintOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLaunchNotificationConstraintDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLaunchNotificationConstraintDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSLaunchNotificationConstraintResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLaunchNotificationConstraintResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLaunchNotificationConstraintResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLaunchNotificationConstraintResource(fields);
}

/**
 * The AWSLaunchNotificationConstraint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLaunchNotificationConstraint = Effect.fn(
  "AWSLaunchNotificationConstraint",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLaunchNotificationConstraintProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSLaunchNotificationConstraintPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLaunchNotificationConstraintResourceTypeSchema,
    {
      propsSchema: AWSLaunchNotificationConstraintPropsSchema,
      requestSchema: AWSLaunchNotificationConstraintRequestSchema,
      outputsSchema: AWSLaunchNotificationConstraintOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLaunchNotificationConstraintResource =
    createAWSLaunchNotificationConstraintDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
