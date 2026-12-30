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

export type AWSAppProps = typeof AWSAppPropsSchema.Type;

export const AWSAppResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pinpoint",
  resource: "app",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSAppPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Name: Schema.String,
  }),
  AWSAppResourceSchema,
);

export type AWSAppOutputs = typeof AWSAppOutputsSchema.Type;

export const AWSAppOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSAppRequest = typeof AWSAppRequestSchema.Type;

export const AWSAppRequestSchema = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Name: Schema.String,
});

/**
 * The AWSAppResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAppResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("app"),
});

/**
 * The AWSAppResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAppResource<Props = AWSAppProps> extends ResourceDeclaration<
  typeof AWSAppResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAppOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAppOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAppOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAppOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAppDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAppDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAppResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAppResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAppResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAppResource(fields);
}

/**
 * The AWSApp function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApp = Effect.fn("AWSApp")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAppProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAppPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAppResourceTypeSchema, {
    propsSchema: AWSAppPropsSchema,
    requestSchema: AWSAppRequestSchema,
    outputsSchema: AWSAppOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAppResource = createAWSAppDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
