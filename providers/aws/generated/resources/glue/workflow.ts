// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSWorkflowProps = typeof AWSWorkflowPropsSchema.Type;

export const AWSWorkflowResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "workflow",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSWorkflowPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    DefaultRunProperties: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Name: Schema.optionalKey(Schema.String),
    MaxConcurrentRuns: Schema.optionalKey(Schema.Int),
  }),
  AWSWorkflowResourceSchema,
);

export type AWSWorkflowOutputs = typeof AWSWorkflowOutputsSchema.Type;

export const AWSWorkflowOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSWorkflowRequest = typeof AWSWorkflowRequestSchema.Type;

export const AWSWorkflowRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  DefaultRunProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  MaxConcurrentRuns: Schema.optionalKey(Schema.Int),
});

/**
 * The AWSWorkflowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkflowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("workflow"),
});

/**
 * The AWSWorkflowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkflowResource<
  Props = AWSWorkflowProps,
> extends ResourceDeclaration<
  typeof AWSWorkflowResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkflowOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkflowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkflowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkflowDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkflowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkflowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkflowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkflowResource(fields);
}

/**
 * The AWSWorkflow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkflow = Effect.fn("AWSWorkflow")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkflowProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkflowPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkflowResourceTypeSchema,
    {
      propsSchema: AWSWorkflowPropsSchema,
      requestSchema: AWSWorkflowRequestSchema,
      outputsSchema: AWSWorkflowOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkflowResource = createAWSWorkflowDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
