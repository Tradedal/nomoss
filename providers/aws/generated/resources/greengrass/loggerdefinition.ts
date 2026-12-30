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

const Logger = Schema.Struct({
  Space: Schema.optionalKey(Schema.Int),
  Type: Schema.String,
  Level: Schema.String,
  Id: Schema.String,
  Component: Schema.String,
}).annotate({ identifier: "Logger" });

const LoggerDefinitionVersion = Schema.Struct({
  Loggers: Schema.Array(Logger),
}).annotate({ identifier: "LoggerDefinitionVersion" });

export type AWSLoggerDefinitionProps =
  typeof AWSLoggerDefinitionPropsSchema.Type;

export const AWSLoggerDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "loggerdefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InitialVersion"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSLoggerDefinitionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String,
    InitialVersion: Schema.optionalKey(LoggerDefinitionVersion),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSLoggerDefinitionResourceSchema,
);

export type AWSLoggerDefinitionOutputs =
  typeof AWSLoggerDefinitionOutputsSchema.Type;

export const AWSLoggerDefinitionOutputsSchema = Schema.Struct({
  LatestVersionArn: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSLoggerDefinitionRequest =
  typeof AWSLoggerDefinitionRequestSchema.Type;

export const AWSLoggerDefinitionRequestSchema = Schema.Struct({
  Name: Schema.String,
  InitialVersion: Schema.optionalKey(LoggerDefinitionVersion),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSLoggerDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLoggerDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("loggerdefinition"),
});

/**
 * The AWSLoggerDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLoggerDefinitionResource<
  Props = AWSLoggerDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSLoggerDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The LatestVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestVersionArn() {
    return this.readOutput(
      "LatestVersionArn",
      Schema.requiredKey(
        AWSLoggerDefinitionOutputsSchema.fields.LatestVersionArn,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLoggerDefinitionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSLoggerDefinitionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLoggerDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLoggerDefinitionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLoggerDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLoggerDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLoggerDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLoggerDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLoggerDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLoggerDefinitionResource(fields);
}

/**
 * The AWSLoggerDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLoggerDefinition = Effect.fn("AWSLoggerDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLoggerDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLoggerDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLoggerDefinitionResourceTypeSchema,
      {
        propsSchema: AWSLoggerDefinitionPropsSchema,
        requestSchema: AWSLoggerDefinitionRequestSchema,
        outputsSchema: AWSLoggerDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLoggerDefinitionResource =
      createAWSLoggerDefinitionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
