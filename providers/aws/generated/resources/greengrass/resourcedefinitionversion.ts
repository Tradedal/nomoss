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

const GroupOwnerSetting = Schema.Struct({
  AutoAddGroupOwner: Schema.Boolean,
  GroupOwner: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GroupOwnerSetting" });

const LocalVolumeResourceData = Schema.Struct({
  SourcePath: Schema.String,
  DestinationPath: Schema.String,
  GroupOwnerSetting: Schema.optionalKey(GroupOwnerSetting),
}).annotate({ identifier: "LocalVolumeResourceData" });

const LocalDeviceResourceData = Schema.Struct({
  SourcePath: Schema.String,
  GroupOwnerSetting: Schema.optionalKey(GroupOwnerSetting),
}).annotate({ identifier: "LocalDeviceResourceData" });

const ResourceDownloadOwnerSetting = Schema.Struct({
  GroupPermission: Schema.String,
  GroupOwner: Schema.String,
}).annotate({ identifier: "ResourceDownloadOwnerSetting" });

const S3MachineLearningModelResourceData = Schema.Struct({
  OwnerSetting: Schema.optionalKey(ResourceDownloadOwnerSetting),
  DestinationPath: Schema.String,
  S3Uri: Schema.String,
}).annotate({ identifier: "S3MachineLearningModelResourceData" });

const SecretsManagerSecretResourceData = Schema.Struct({
  ARN: Schema.String,
  AdditionalStagingLabelsToDownload: Schema.optionalKey(
    Schema.Array(Schema.String),
  ),
}).annotate({ identifier: "SecretsManagerSecretResourceData" });

const SageMakerMachineLearningModelResourceData = Schema.Struct({
  OwnerSetting: Schema.optionalKey(ResourceDownloadOwnerSetting),
  SageMakerJobArn: Schema.String,
  DestinationPath: Schema.String,
}).annotate({ identifier: "SageMakerMachineLearningModelResourceData" });

const ResourceDataContainer = Schema.Struct({
  LocalVolumeResourceData: Schema.optionalKey(LocalVolumeResourceData),
  LocalDeviceResourceData: Schema.optionalKey(LocalDeviceResourceData),
  S3MachineLearningModelResourceData: Schema.optionalKey(
    S3MachineLearningModelResourceData,
  ),
  SecretsManagerSecretResourceData: Schema.optionalKey(
    SecretsManagerSecretResourceData,
  ),
  SageMakerMachineLearningModelResourceData: Schema.optionalKey(
    SageMakerMachineLearningModelResourceData,
  ),
}).annotate({ identifier: "ResourceDataContainer" });

const ResourceInstance = Schema.Struct({
  ResourceDataContainer: ResourceDataContainer,
  Id: Schema.String,
  Name: Schema.String,
}).annotate({ identifier: "ResourceInstance" });

const ResourceInputProperties = Schema.Struct({
  ResourceDefinitionId: Schema.String,
  Resources: Schema.Array(ResourceInstance),
});

export type AWSResourceDefinitionVersionProps =
  typeof AWSResourceDefinitionVersionPropsSchema.Type;

export const AWSResourceDefinitionVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "resourcedefinitionversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Resources"], ["ResourceDefinitionId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSResourceDefinitionVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResourceDefinitionVersionResourceSchema,
);

export type AWSResourceDefinitionVersionOutputs =
  typeof AWSResourceDefinitionVersionOutputsSchema.Type;

export const AWSResourceDefinitionVersionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSResourceDefinitionVersionRequest =
  typeof AWSResourceDefinitionVersionRequestSchema.Type;

export const AWSResourceDefinitionVersionRequestSchema =
  ResourceInputProperties;

/**
 * The AWSResourceDefinitionVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceDefinitionVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("resourcedefinitionversion"),
});

/**
 * The AWSResourceDefinitionVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceDefinitionVersionResource<
  Props = AWSResourceDefinitionVersionProps,
> extends ResourceDeclaration<
  typeof AWSResourceDefinitionVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSResourceDefinitionVersionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSResourceDefinitionVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSResourceDefinitionVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResourceDefinitionVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceDefinitionVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSResourceDefinitionVersionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceDefinitionVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceDefinitionVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceDefinitionVersionResource(fields);
}

/**
 * The AWSResourceDefinitionVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceDefinitionVersion = Effect.fn(
  "AWSResourceDefinitionVersion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResourceDefinitionVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSResourceDefinitionVersionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResourceDefinitionVersionResourceTypeSchema,
    {
      propsSchema: AWSResourceDefinitionVersionPropsSchema,
      requestSchema: AWSResourceDefinitionVersionRequestSchema,
      outputsSchema: AWSResourceDefinitionVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResourceDefinitionVersionResource =
    createAWSResourceDefinitionVersionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
