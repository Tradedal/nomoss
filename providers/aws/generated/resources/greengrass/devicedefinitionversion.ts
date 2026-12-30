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

const Device = Schema.Struct({
  SyncShadow: Schema.optionalKey(Schema.Boolean),
  ThingArn: Schema.String,
  Id: Schema.String,
  CertificateArn: Schema.String,
}).annotate({ identifier: "Device" });

const ResourceInputProperties = Schema.Struct({
  DeviceDefinitionId: Schema.String,
  Devices: Schema.Array(Device),
});

export type AWSDeviceDefinitionVersionProps =
  typeof AWSDeviceDefinitionVersionPropsSchema.Type;

export const AWSDeviceDefinitionVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "devicedefinitionversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DeviceDefinitionId"], ["Devices"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDeviceDefinitionVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDeviceDefinitionVersionResourceSchema,
);

export type AWSDeviceDefinitionVersionOutputs =
  typeof AWSDeviceDefinitionVersionOutputsSchema.Type;

export const AWSDeviceDefinitionVersionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDeviceDefinitionVersionRequest =
  typeof AWSDeviceDefinitionVersionRequestSchema.Type;

export const AWSDeviceDefinitionVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSDeviceDefinitionVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeviceDefinitionVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("devicedefinitionversion"),
});

/**
 * The AWSDeviceDefinitionVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeviceDefinitionVersionResource<
  Props = AWSDeviceDefinitionVersionProps,
> extends ResourceDeclaration<
  typeof AWSDeviceDefinitionVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDeviceDefinitionVersionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDeviceDefinitionVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDeviceDefinitionVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDeviceDefinitionVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeviceDefinitionVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeviceDefinitionVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeviceDefinitionVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeviceDefinitionVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeviceDefinitionVersionResource(fields);
}

/**
 * The AWSDeviceDefinitionVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeviceDefinitionVersion = Effect.fn(
  "AWSDeviceDefinitionVersion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDeviceDefinitionVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSDeviceDefinitionVersionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDeviceDefinitionVersionResourceTypeSchema,
    {
      propsSchema: AWSDeviceDefinitionVersionPropsSchema,
      requestSchema: AWSDeviceDefinitionVersionRequestSchema,
      outputsSchema: AWSDeviceDefinitionVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDeviceDefinitionVersionResource =
    createAWSDeviceDefinitionVersionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
