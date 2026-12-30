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

const ConnectorDefinitionVersion = Schema.Struct({
  Connectors: Schema.Array(Connector),
}).annotate({ identifier: "ConnectorDefinitionVersion" });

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

const ConnectorDefinitionVersion_1 = Schema.Struct({
  Connectors: Schema.Array(Connector_1),
}).annotate({ identifier: "ConnectorDefinitionVersion_1" });

export type AWSConnectorDefinitionProps =
  typeof AWSConnectorDefinitionPropsSchema.Type;

export const AWSConnectorDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "connectordefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InitialVersion"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSConnectorDefinitionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String,
    InitialVersion: Schema.optionalKey(ConnectorDefinitionVersion),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSConnectorDefinitionResourceSchema,
);

export type AWSConnectorDefinitionOutputs =
  typeof AWSConnectorDefinitionOutputsSchema.Type;

export const AWSConnectorDefinitionOutputsSchema = Schema.Struct({
  LatestVersionArn: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSConnectorDefinitionRequest =
  typeof AWSConnectorDefinitionRequestSchema.Type;

export const AWSConnectorDefinitionRequestSchema = Schema.Struct({
  Name: Schema.String,
  InitialVersion: Schema.optionalKey(ConnectorDefinitionVersion_1),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSConnectorDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectorDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("connectordefinition"),
});

/**
 * The AWSConnectorDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectorDefinitionResource<
  Props = AWSConnectorDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSConnectorDefinitionResourceTypeSchema.Type,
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
        AWSConnectorDefinitionOutputsSchema.fields.LatestVersionArn,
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
      Schema.requiredKey(AWSConnectorDefinitionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSConnectorDefinitionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectorDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSConnectorDefinitionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConnectorDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectorDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectorDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectorDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectorDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectorDefinitionResource(fields);
}

/**
 * The AWSConnectorDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnectorDefinition = Effect.fn("AWSConnectorDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConnectorDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConnectorDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConnectorDefinitionResourceTypeSchema,
      {
        propsSchema: AWSConnectorDefinitionPropsSchema,
        requestSchema: AWSConnectorDefinitionRequestSchema,
        outputsSchema: AWSConnectorDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConnectorDefinitionResource =
      createAWSConnectorDefinitionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
