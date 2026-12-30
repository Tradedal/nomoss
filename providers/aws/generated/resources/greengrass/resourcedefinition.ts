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

const ResourceDefinitionVersion = Schema.Struct({
  Resources: Schema.Array(ResourceInstance),
}).annotate({ identifier: "ResourceDefinitionVersion" });

export type AWSResourceDefinitionProps =
  typeof AWSResourceDefinitionPropsSchema.Type;

export const AWSResourceDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "resourcedefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InitialVersion"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSResourceDefinitionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Name: Schema.String,
    InitialVersion: Schema.optionalKey(ResourceDefinitionVersion),
  }),
  AWSResourceDefinitionResourceSchema,
);

export type AWSResourceDefinitionOutputs =
  typeof AWSResourceDefinitionOutputsSchema.Type;

export const AWSResourceDefinitionOutputsSchema = Schema.Struct({
  LatestVersionArn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSResourceDefinitionRequest =
  typeof AWSResourceDefinitionRequestSchema.Type;

export const AWSResourceDefinitionRequestSchema = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Name: Schema.String,
  InitialVersion: Schema.optionalKey(ResourceDefinitionVersion),
});

/**
 * The AWSResourceDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("resourcedefinition"),
});

/**
 * The AWSResourceDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceDefinitionResource<
  Props = AWSResourceDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSResourceDefinitionResourceTypeSchema.Type,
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
        AWSResourceDefinitionOutputsSchema.fields.LatestVersionArn,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSResourceDefinitionOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResourceDefinitionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourceDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSResourceDefinitionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResourceDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceDefinitionResource(fields);
}

/**
 * The AWSResourceDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceDefinition = Effect.fn("AWSResourceDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResourceDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResourceDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResourceDefinitionResourceTypeSchema,
      {
        propsSchema: AWSResourceDefinitionPropsSchema,
        requestSchema: AWSResourceDefinitionRequestSchema,
        outputsSchema: AWSResourceDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResourceDefinitionResource =
      createAWSResourceDefinitionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
