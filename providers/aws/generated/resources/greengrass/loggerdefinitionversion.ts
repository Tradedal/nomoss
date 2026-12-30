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

const Logger = Schema.Struct({
  Space: Schema.optionalKey(Schema.Int),
  Type: Schema.String,
  Level: Schema.String,
  Id: Schema.String,
  Component: Schema.String,
}).annotate({ identifier: "Logger" });

const ResourceInputProperties = Schema.Struct({
  LoggerDefinitionId: Schema.String,
  Loggers: Schema.Array(Logger),
});

export type AWSLoggerDefinitionVersionProps =
  typeof AWSLoggerDefinitionVersionPropsSchema.Type;

export const AWSLoggerDefinitionVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "loggerdefinitionversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["LoggerDefinitionId"], ["Loggers"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSLoggerDefinitionVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLoggerDefinitionVersionResourceSchema,
);

export type AWSLoggerDefinitionVersionOutputs =
  typeof AWSLoggerDefinitionVersionOutputsSchema.Type;

export const AWSLoggerDefinitionVersionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSLoggerDefinitionVersionRequest =
  typeof AWSLoggerDefinitionVersionRequestSchema.Type;

export const AWSLoggerDefinitionVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSLoggerDefinitionVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLoggerDefinitionVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("loggerdefinitionversion"),
});

/**
 * The AWSLoggerDefinitionVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLoggerDefinitionVersionResource<
  Props = AWSLoggerDefinitionVersionProps,
> extends ResourceDeclaration<
  typeof AWSLoggerDefinitionVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSLoggerDefinitionVersionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSLoggerDefinitionVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLoggerDefinitionVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLoggerDefinitionVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLoggerDefinitionVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLoggerDefinitionVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLoggerDefinitionVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLoggerDefinitionVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLoggerDefinitionVersionResource(fields);
}

/**
 * The AWSLoggerDefinitionVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLoggerDefinitionVersion = Effect.fn(
  "AWSLoggerDefinitionVersion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLoggerDefinitionVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSLoggerDefinitionVersionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLoggerDefinitionVersionResourceTypeSchema,
    {
      propsSchema: AWSLoggerDefinitionVersionPropsSchema,
      requestSchema: AWSLoggerDefinitionVersionRequestSchema,
      outputsSchema: AWSLoggerDefinitionVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLoggerDefinitionVersionResource =
    createAWSLoggerDefinitionVersionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
