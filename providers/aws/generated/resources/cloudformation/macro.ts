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
  FunctionName: Schema.String,
  LogGroupName: Schema.optionalKey(Schema.String),
  LogRoleARN: Schema.optionalKey(Schema.String),
  Name: Schema.String,
});

export type AWSMacroProps = typeof AWSMacroPropsSchema.Type;

export const AWSMacroResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudformation",
  resource: "macro",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSMacroPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMacroResourceSchema,
);

export type AWSMacroOutputs = typeof AWSMacroOutputsSchema.Type;

export const AWSMacroOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSMacroRequest = typeof AWSMacroRequestSchema.Type;

export const AWSMacroRequestSchema = ResourceInputProperties;

/**
 * The AWSMacroResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMacroResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("macro"),
});

/**
 * The AWSMacroResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMacroResource<
  Props = AWSMacroProps,
> extends ResourceDeclaration<typeof AWSMacroResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSMacroOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMacroOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSMacroOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMacroDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMacroDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSMacroResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMacroResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMacroResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMacroResource(fields);
}

/**
 * The AWSMacro function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMacro = Effect.fn("AWSMacro")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMacroProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMacroPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSMacroResourceTypeSchema, {
    propsSchema: AWSMacroPropsSchema,
    requestSchema: AWSMacroRequestSchema,
    outputsSchema: AWSMacroOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSMacroResource = createAWSMacroDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
