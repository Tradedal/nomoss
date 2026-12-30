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

const Device = Schema.Struct({
  SyncShadow: Schema.optionalKey(Schema.Boolean),
  ThingArn: Schema.String,
  Id: Schema.String,
  CertificateArn: Schema.String,
}).annotate({ identifier: "Device" });

const DeviceDefinitionVersion = Schema.Struct({
  Devices: Schema.Array(Device),
}).annotate({ identifier: "DeviceDefinitionVersion" });

export type AWSDeviceDefinitionProps =
  typeof AWSDeviceDefinitionPropsSchema.Type;

export const AWSDeviceDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "devicedefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InitialVersion"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDeviceDefinitionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String,
    InitialVersion: Schema.optionalKey(DeviceDefinitionVersion),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSDeviceDefinitionResourceSchema,
);

export type AWSDeviceDefinitionOutputs =
  typeof AWSDeviceDefinitionOutputsSchema.Type;

export const AWSDeviceDefinitionOutputsSchema = Schema.Struct({
  LatestVersionArn: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDeviceDefinitionRequest =
  typeof AWSDeviceDefinitionRequestSchema.Type;

export const AWSDeviceDefinitionRequestSchema = Schema.Struct({
  Name: Schema.String,
  InitialVersion: Schema.optionalKey(DeviceDefinitionVersion),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSDeviceDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeviceDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("devicedefinition"),
});

/**
 * The AWSDeviceDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeviceDefinitionResource<
  Props = AWSDeviceDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSDeviceDefinitionResourceTypeSchema.Type,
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
        AWSDeviceDefinitionOutputsSchema.fields.LatestVersionArn,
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
      Schema.requiredKey(AWSDeviceDefinitionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDeviceDefinitionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeviceDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeviceDefinitionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeviceDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeviceDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeviceDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeviceDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeviceDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeviceDefinitionResource(fields);
}

/**
 * The AWSDeviceDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeviceDefinition = Effect.fn("AWSDeviceDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDeviceDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDeviceDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDeviceDefinitionResourceTypeSchema,
      {
        propsSchema: AWSDeviceDefinitionPropsSchema,
        requestSchema: AWSDeviceDefinitionRequestSchema,
        outputsSchema: AWSDeviceDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDeviceDefinitionResource =
      createAWSDeviceDefinitionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
