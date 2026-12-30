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
  LoggerDefinitionVersionArn: Schema.optionalKey(Schema.String),
  DeviceDefinitionVersionArn: Schema.optionalKey(Schema.String),
  FunctionDefinitionVersionArn: Schema.optionalKey(Schema.String),
  CoreDefinitionVersionArn: Schema.optionalKey(Schema.String),
  ResourceDefinitionVersionArn: Schema.optionalKey(Schema.String),
  ConnectorDefinitionVersionArn: Schema.optionalKey(Schema.String),
  SubscriptionDefinitionVersionArn: Schema.optionalKey(Schema.String),
  GroupId: Schema.String,
});

export type AWSGroupVersionProps = typeof AWSGroupVersionPropsSchema.Type;

export const AWSGroupVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "groupversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["CoreDefinitionVersionArn"],
        ["DeviceDefinitionVersionArn"],
        ["ConnectorDefinitionVersionArn"],
        ["SubscriptionDefinitionVersionArn"],
        ["LoggerDefinitionVersionArn"],
        ["GroupId"],
        ["ResourceDefinitionVersionArn"],
        ["FunctionDefinitionVersionArn"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSGroupVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGroupVersionResourceSchema,
);

export type AWSGroupVersionOutputs = typeof AWSGroupVersionOutputsSchema.Type;

export const AWSGroupVersionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSGroupVersionRequest = typeof AWSGroupVersionRequestSchema.Type;

export const AWSGroupVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSGroupVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGroupVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("groupversion"),
});

/**
 * The AWSGroupVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGroupVersionResource<
  Props = AWSGroupVersionProps,
> extends ResourceDeclaration<
  typeof AWSGroupVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSGroupVersionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGroupVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGroupVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGroupVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGroupVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGroupVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGroupVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGroupVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGroupVersionResource(fields);
}

/**
 * The AWSGroupVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGroupVersion = Effect.fn("AWSGroupVersion")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGroupVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGroupVersionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSGroupVersionResourceTypeSchema,
    {
      propsSchema: AWSGroupVersionPropsSchema,
      requestSchema: AWSGroupVersionRequestSchema,
      outputsSchema: AWSGroupVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSGroupVersionResource = createAWSGroupVersionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
