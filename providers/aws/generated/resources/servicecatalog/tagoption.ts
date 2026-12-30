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
  Active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "The TagOption active state." }),
  ),
  Value: Schema.String.annotate({ description: "The TagOption value." }),
  Key: Schema.String.annotate({ description: "The TagOption key." }),
});

export type AWSTagOptionProps = typeof AWSTagOptionPropsSchema.Type;

export const AWSTagOptionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "servicecatalog",
  resource: "tagoption",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Value"], ["Key"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSTagOptionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTagOptionResourceSchema,
);

export type AWSTagOptionOutputs = typeof AWSTagOptionOutputsSchema.Type;

export const AWSTagOptionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The TagOption identifier." }),
  ),
});

export type AWSTagOptionRequest = typeof AWSTagOptionRequestSchema.Type;

export const AWSTagOptionRequestSchema = ResourceInputProperties;

/**
 * The AWSTagOptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTagOptionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("tagoption"),
});

/**
 * The AWSTagOptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTagOptionResource<
  Props = AWSTagOptionProps,
> extends ResourceDeclaration<
  typeof AWSTagOptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTagOptionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTagOptionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTagOptionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTagOptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTagOptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTagOptionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTagOptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTagOptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTagOptionResource(fields);
}

/**
 * The AWSTagOption function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTagOption = Effect.fn("AWSTagOption")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTagOptionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTagOptionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTagOptionResourceTypeSchema,
    {
      propsSchema: AWSTagOptionPropsSchema,
      requestSchema: AWSTagOptionRequestSchema,
      outputsSchema: AWSTagOptionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTagOptionResource = createAWSTagOptionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
