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

const Connector = Schema.Struct({
  ConnectorArn: Schema.String,
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  Id: Schema.String,
}).annotate({ identifier: "Connector" });

const Connector_1 = Schema.Struct({
  ConnectorArn: Schema.String,
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Id: Schema.String,
}).annotate({ identifier: "Connector_1" });

export type AWSConnectorDefinitionVersionProps =
  typeof AWSConnectorDefinitionVersionPropsSchema.Type;

export const AWSConnectorDefinitionVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "connectordefinitionversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ConnectorDefinitionId"], ["Connectors"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSConnectorDefinitionVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Connectors: Schema.Array(Connector),
    ConnectorDefinitionId: Schema.String,
  }),
  AWSConnectorDefinitionVersionResourceSchema,
);

export type AWSConnectorDefinitionVersionOutputs =
  typeof AWSConnectorDefinitionVersionOutputsSchema.Type;

export const AWSConnectorDefinitionVersionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSConnectorDefinitionVersionRequest =
  typeof AWSConnectorDefinitionVersionRequestSchema.Type;

export const AWSConnectorDefinitionVersionRequestSchema = Schema.Struct({
  Connectors: Schema.Array(Connector_1),
  ConnectorDefinitionId: Schema.String,
});

/**
 * The AWSConnectorDefinitionVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectorDefinitionVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("connectordefinitionversion"),
});

/**
 * The AWSConnectorDefinitionVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectorDefinitionVersionResource<
  Props = AWSConnectorDefinitionVersionProps,
> extends ResourceDeclaration<
  typeof AWSConnectorDefinitionVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSConnectorDefinitionVersionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSConnectorDefinitionVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSConnectorDefinitionVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConnectorDefinitionVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectorDefinitionVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSConnectorDefinitionVersionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectorDefinitionVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectorDefinitionVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectorDefinitionVersionResource(fields);
}

/**
 * The AWSConnectorDefinitionVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnectorDefinitionVersion = Effect.fn(
  "AWSConnectorDefinitionVersion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectorDefinitionVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSConnectorDefinitionVersionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectorDefinitionVersionResourceTypeSchema,
    {
      propsSchema: AWSConnectorDefinitionVersionPropsSchema,
      requestSchema: AWSConnectorDefinitionVersionRequestSchema,
      outputsSchema: AWSConnectorDefinitionVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectorDefinitionVersionResource =
    createAWSConnectorDefinitionVersionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
