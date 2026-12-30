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

const GroupVersion = Schema.Struct({
  LoggerDefinitionVersionArn: Schema.optionalKey(Schema.String),
  DeviceDefinitionVersionArn: Schema.optionalKey(Schema.String),
  FunctionDefinitionVersionArn: Schema.optionalKey(Schema.String),
  CoreDefinitionVersionArn: Schema.optionalKey(Schema.String),
  ResourceDefinitionVersionArn: Schema.optionalKey(Schema.String),
  ConnectorDefinitionVersionArn: Schema.optionalKey(Schema.String),
  SubscriptionDefinitionVersionArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GroupVersion" });

export type AWSGroupProps = typeof AWSGroupPropsSchema.Type;

export const AWSGroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "greengrass",
  resource: "group",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["InitialVersion"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    RoleArn: Schema.optionalKey(Schema.String),
    Name: Schema.String,
    InitialVersion: Schema.optionalKey(GroupVersion),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSGroupResourceSchema,
);

export type AWSGroupOutputs = typeof AWSGroupOutputsSchema.Type;

export const AWSGroupOutputsSchema = Schema.Struct({
  LatestVersionArn: Schema.optionalKey(Schema.String),
  RoleAttachedAt: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSGroupRequest = typeof AWSGroupRequestSchema.Type;

export const AWSGroupRequestSchema = Schema.Struct({
  RoleArn: Schema.optionalKey(Schema.String),
  Name: Schema.String,
  InitialVersion: Schema.optionalKey(GroupVersion),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("group"),
});

/**
 * The AWSGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGroupResource<
  Props = AWSGroupProps,
> extends ResourceDeclaration<typeof AWSGroupResourceTypeSchema.Type, Props> {
  /**
   * The LatestVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestVersionArn() {
    return this.readOutput(
      "LatestVersionArn",
      Schema.requiredKey(AWSGroupOutputsSchema.fields.LatestVersionArn),
    );
  }
  /**
   * The RoleAttachedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoleAttachedAt() {
    return this.readOutput(
      "RoleAttachedAt",
      Schema.requiredKey(AWSGroupOutputsSchema.fields.RoleAttachedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGroupOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGroupDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGroupResource(fields);
}

/**
 * The AWSGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGroup = Effect.fn("AWSGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGroupPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSGroupResourceTypeSchema, {
    propsSchema: AWSGroupPropsSchema,
    requestSchema: AWSGroupRequestSchema,
    outputsSchema: AWSGroupOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSGroupResource = createAWSGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
