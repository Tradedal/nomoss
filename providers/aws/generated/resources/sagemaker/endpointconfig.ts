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

const ManagedInstanceScaling = Schema.Struct({
  Status: Schema.optionalKey(Schema.String),
  MaxInstanceCount: Schema.optionalKey(Schema.Int),
  MinInstanceCount: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ManagedInstanceScaling" });

const InstancePools = Schema.Struct({
  ModelNameOverride: Schema.optionalKey(Schema.String),
  InstanceType: Schema.String,
  Priority: Schema.Int,
}).annotate({ identifier: "InstancePools" });

const RoutingConfig = Schema.Struct({
  RoutingStrategy: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RoutingConfig" });

const CapacityReservationConfig = Schema.Struct({
  MlReservationArn: Schema.optionalKey(Schema.String),
  CapacityReservationPreference: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CapacityReservationConfig" });

const ServerlessConfig = Schema.Struct({
  MaxConcurrency: Schema.Int,
  MemorySizeInMB: Schema.Int,
  ProvisionedConcurrency: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ServerlessConfig" });

const ProductionVariant = Schema.Struct({
  ManagedInstanceScaling: Schema.optionalKey(ManagedInstanceScaling),
  InstancePools: Schema.optionalKey(Schema.Array(InstancePools)),
  ModelName: Schema.optionalKey(Schema.String),
  VolumeSizeInGB: Schema.optionalKey(Schema.Int),
  EnableSSMAccess: Schema.optionalKey(Schema.Boolean),
  VariantName: Schema.String,
  InitialInstanceCount: Schema.optionalKey(Schema.Int),
  VariantInstanceProvisionTimeoutInSeconds: Schema.optionalKey(Schema.Int),
  RoutingConfig: Schema.optionalKey(RoutingConfig),
  InitialVariantWeight: Schema.optionalKey(Schema.Finite),
  ModelDataDownloadTimeoutInSeconds: Schema.optionalKey(Schema.Int),
  CapacityReservationConfig: Schema.optionalKey(CapacityReservationConfig),
  InferenceAmiVersion: Schema.optionalKey(Schema.String),
  ContainerStartupHealthCheckTimeoutInSeconds: Schema.optionalKey(Schema.Int),
  ServerlessConfig: Schema.optionalKey(ServerlessConfig),
  InstanceType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProductionVariant" });

const CaptureOption = Schema.Struct({ CaptureMode: Schema.String }).annotate({
  identifier: "CaptureOption",
});

const CaptureContentTypeHeader = Schema.Struct({
  CsvContentTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  JsonContentTypes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "CaptureContentTypeHeader" });

const DataCaptureConfig = Schema.Struct({
  CaptureOptions: Schema.Array(CaptureOption),
  KmsKeyId: Schema.optionalKey(Schema.String),
  DestinationS3Uri: Schema.String,
  InitialSamplingPercentage: Schema.Int,
  CaptureContentTypeHeader: Schema.optionalKey(CaptureContentTypeHeader),
  EnableCapture: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "DataCaptureConfig" });

const AsyncInferenceClientConfig = Schema.Struct({
  MaxConcurrentInvocationsPerInstance: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AsyncInferenceClientConfig" });

const AsyncInferenceNotificationConfig = Schema.Struct({
  IncludeInferenceResponseIn: Schema.optionalKey(Schema.Array(Schema.String)),
  SuccessTopic: Schema.optionalKey(Schema.String),
  ErrorTopic: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AsyncInferenceNotificationConfig" });

const AsyncInferenceOutputConfig = Schema.Struct({
  NotificationConfig: Schema.optionalKey(AsyncInferenceNotificationConfig),
  KmsKeyId: Schema.optionalKey(Schema.String),
  S3OutputPath: Schema.optionalKey(Schema.String),
  S3FailurePath: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AsyncInferenceOutputConfig" });

const AsyncInferenceConfig = Schema.Struct({
  ClientConfig: Schema.optionalKey(AsyncInferenceClientConfig),
  OutputConfig: AsyncInferenceOutputConfig,
}).annotate({ identifier: "AsyncInferenceConfig" });

const VpcConfig = Schema.Struct({
  SecurityGroupIds: Schema.Array(Schema.String),
  Subnets: Schema.Array(Schema.String),
}).annotate({ identifier: "VpcConfig" });

const ClarifyTextConfig = Schema.Struct({
  Language: Schema.String,
  Granularity: Schema.String,
}).annotate({ identifier: "ClarifyTextConfig" });

const ClarifyShapBaselineConfig = Schema.Struct({
  MimeType: Schema.optionalKey(Schema.String),
  ShapBaseline: Schema.optionalKey(Schema.String),
  ShapBaselineUri: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ClarifyShapBaselineConfig" });

const ClarifyShapConfig = Schema.Struct({
  TextConfig: Schema.optionalKey(ClarifyTextConfig),
  UseLogit: Schema.optionalKey(Schema.Boolean),
  Seed: Schema.optionalKey(Schema.Int),
  ShapBaselineConfig: ClarifyShapBaselineConfig,
  NumberOfSamples: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ClarifyShapConfig" });

const ClarifyHeader = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "ClarifyHeader",
});

const ClarifyFeatureType = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "ClarifyFeatureType",
});

const ClarifyInferenceConfig = Schema.Struct({
  ContentTemplate: Schema.optionalKey(Schema.String),
  LabelHeaders: Schema.optionalKey(Schema.Array(ClarifyHeader)),
  MaxPayloadInMB: Schema.optionalKey(Schema.Int),
  ProbabilityIndex: Schema.optionalKey(Schema.Int),
  LabelAttribute: Schema.optionalKey(Schema.String),
  FeatureTypes: Schema.optionalKey(Schema.Array(ClarifyFeatureType)),
  FeatureHeaders: Schema.optionalKey(Schema.Array(ClarifyHeader)),
  LabelIndex: Schema.optionalKey(Schema.Int),
  ProbabilityAttribute: Schema.optionalKey(Schema.String),
  FeaturesAttribute: Schema.optionalKey(Schema.String),
  MaxRecordCount: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ClarifyInferenceConfig" });

const ClarifyExplainerConfig = Schema.Struct({
  EnableExplanations: Schema.optionalKey(Schema.String),
  ShapConfig: ClarifyShapConfig,
  InferenceConfig: Schema.optionalKey(ClarifyInferenceConfig),
}).annotate({ identifier: "ClarifyExplainerConfig" });

const ExplainerConfig = Schema.Struct({
  ClarifyExplainerConfig: Schema.optionalKey(ClarifyExplainerConfig),
}).annotate({ identifier: "ExplainerConfig" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ShadowProductionVariants: Schema.optionalKey(Schema.Array(ProductionVariant)),
  DataCaptureConfig: Schema.optionalKey(DataCaptureConfig),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  EnableNetworkIsolation: Schema.optionalKey(Schema.Boolean),
  ProductionVariants: Schema.Array(ProductionVariant),
  KmsKeyId: Schema.optionalKey(Schema.String),
  AsyncInferenceConfig: Schema.optionalKey(AsyncInferenceConfig),
  VpcConfig: Schema.optionalKey(VpcConfig),
  EndpointConfigName: Schema.optionalKey(Schema.String),
  ExplainerConfig: Schema.optionalKey(ExplainerConfig),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSEndpointConfigProps = typeof AWSEndpointConfigPropsSchema.Type;

export const AWSEndpointConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "endpointconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["KmsKeyId"],
        ["AsyncInferenceConfig"],
        ["ExecutionRoleArn"],
        ["ShadowProductionVariants"],
        ["EnableNetworkIsolation"],
        ["ProductionVariants"],
        ["DataCaptureConfig"],
        ["ExplainerConfig"],
        ["EndpointConfigName"],
        ["VpcConfig"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSEndpointConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEndpointConfigResourceSchema,
);

export type AWSEndpointConfigOutputs =
  typeof AWSEndpointConfigOutputsSchema.Type;

export const AWSEndpointConfigOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSEndpointConfigRequest =
  typeof AWSEndpointConfigRequestSchema.Type;

export const AWSEndpointConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSEndpointConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEndpointConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("endpointconfig"),
});

/**
 * The AWSEndpointConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEndpointConfigResource<
  Props = AWSEndpointConfigProps,
> extends ResourceDeclaration<
  typeof AWSEndpointConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEndpointConfigOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEndpointConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEndpointConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEndpointConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEndpointConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEndpointConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEndpointConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEndpointConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEndpointConfigResource(fields);
}

/**
 * The AWSEndpointConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEndpointConfig = Effect.fn("AWSEndpointConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEndpointConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEndpointConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEndpointConfigResourceTypeSchema,
      {
        propsSchema: AWSEndpointConfigPropsSchema,
        requestSchema: AWSEndpointConfigRequestSchema,
        outputsSchema: AWSEndpointConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEndpointConfigResource =
      createAWSEndpointConfigDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
