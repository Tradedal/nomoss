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

const SsmControls = Schema.Struct({
  ErrorPercentage: Schema.optionalKey(Schema.Int),
  ConcurrentExecutionRatePercentage: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SsmControls" });

const ExecutionControls = Schema.Struct({
  SsmControls: Schema.optionalKey(SsmControls),
}).annotate({ identifier: "ExecutionControls" });

export type AWSRemediationConfigurationProps =
  typeof AWSRemediationConfigurationPropsSchema.Type;

export const AWSRemediationConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "config",
    resource: "remediationconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ConfigRuleName"]],
    },
    primaryIdentifier: ["/properties/ConfigRuleName"],
  });

export const AWSRemediationConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    TargetVersion: Schema.optionalKey(Schema.String),
    ExecutionControls: Schema.optionalKey(ExecutionControls),
    Parameters: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    TargetType: Schema.String,
    ConfigRuleName: Schema.String,
    ResourceType: Schema.optionalKey(Schema.String),
    RetryAttemptSeconds: Schema.optionalKey(Schema.Int),
    MaximumAutomaticAttempts: Schema.optionalKey(Schema.Int),
    TargetId: Schema.String,
    Automatic: Schema.optionalKey(Schema.Boolean),
  }),
  AWSRemediationConfigurationResourceSchema,
);

export type AWSRemediationConfigurationOutputs =
  typeof AWSRemediationConfigurationOutputsSchema.Type;

export const AWSRemediationConfigurationOutputsSchema = Schema.Struct({
  ConfigRuleName: Schema.String,
});

export type AWSRemediationConfigurationRequest =
  typeof AWSRemediationConfigurationRequestSchema.Type;

export const AWSRemediationConfigurationRequestSchema = Schema.Struct({
  TargetVersion: Schema.optionalKey(Schema.String),
  ExecutionControls: Schema.optionalKey(ExecutionControls),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  TargetType: Schema.String,
  ConfigRuleName: Schema.String,
  ResourceType: Schema.optionalKey(Schema.String),
  RetryAttemptSeconds: Schema.optionalKey(Schema.Int),
  MaximumAutomaticAttempts: Schema.optionalKey(Schema.Int),
  TargetId: Schema.String,
  Automatic: Schema.optionalKey(Schema.Boolean),
});

/**
 * The AWSRemediationConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRemediationConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("config"),
  resource: Schema.tag("remediationconfiguration"),
});

/**
 * The AWSRemediationConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRemediationConfigurationResource<
  Props = AWSRemediationConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSRemediationConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConfigRuleName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigRuleName() {
    return this.readOutput(
      "ConfigRuleName",
      AWSRemediationConfigurationOutputsSchema.fields.ConfigRuleName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSRemediationConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSRemediationConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRemediationConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRemediationConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRemediationConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRemediationConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRemediationConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRemediationConfigurationResource(fields);
}

/**
 * The AWSRemediationConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRemediationConfiguration = Effect.fn(
  "AWSRemediationConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRemediationConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSRemediationConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRemediationConfigurationResourceTypeSchema,
    {
      propsSchema: AWSRemediationConfigurationPropsSchema,
      requestSchema: AWSRemediationConfigurationRequestSchema,
      outputsSchema: AWSRemediationConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRemediationConfigurationResource =
    createAWSRemediationConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
