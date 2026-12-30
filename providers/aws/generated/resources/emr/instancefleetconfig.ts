// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  type ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

const SpotProvisioningSpecification = Schema.Struct({
  AllocationStrategy: Schema.optionalKey(Schema.String),
  TimeoutDurationMinutes: Schema.Int,
  TimeoutAction: Schema.String,
  BlockDurationMinutes: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SpotProvisioningSpecification" });

const OnDemandCapacityReservationOptions = Schema.Struct({
  UsageStrategy: Schema.optionalKey(Schema.String),
  CapacityReservationResourceGroupArn: Schema.optionalKey(Schema.String),
  CapacityReservationPreference: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OnDemandCapacityReservationOptions" });

const OnDemandProvisioningSpecification = Schema.Struct({
  CapacityReservationOptions: Schema.optionalKey(
    OnDemandCapacityReservationOptions,
  ),
  AllocationStrategy: Schema.String,
}).annotate({ identifier: "OnDemandProvisioningSpecification" });

const InstanceFleetProvisioningSpecifications = Schema.Struct({
  SpotSpecification: Schema.optionalKey(SpotProvisioningSpecification),
  OnDemandSpecification: Schema.optionalKey(OnDemandProvisioningSpecification),
}).annotate({ identifier: "InstanceFleetProvisioningSpecifications" });

const OnDemandResizingSpecification = Schema.Struct({
  CapacityReservationOptions: Schema.optionalKey(
    OnDemandCapacityReservationOptions,
  ),
  AllocationStrategy: Schema.optionalKey(Schema.String),
  TimeoutDurationMinutes: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "OnDemandResizingSpecification" });

const SpotResizingSpecification = Schema.Struct({
  AllocationStrategy: Schema.optionalKey(Schema.String),
  TimeoutDurationMinutes: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SpotResizingSpecification" });

const InstanceFleetResizingSpecifications = Schema.Struct({
  OnDemandResizeSpecification: Schema.optionalKey(
    OnDemandResizingSpecification,
  ),
  SpotResizeSpecification: Schema.optionalKey(SpotResizingSpecification),
}).annotate({ identifier: "InstanceFleetResizingSpecifications" });

const VolumeSpecification = Schema.Struct({
  SizeInGB: Schema.Int,
  Throughput: Schema.optionalKey(Schema.Int),
  VolumeType: Schema.String,
  Iops: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VolumeSpecification" });

const EbsBlockDeviceConfig = Schema.Struct({
  VolumeSpecification: VolumeSpecification,
  VolumesPerInstance: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "EbsBlockDeviceConfig" });

const EbsConfiguration = Schema.Struct({
  EbsBlockDeviceConfigs: Schema.optionalKey(
    Schema.Array(EbsBlockDeviceConfig).check(Schema.isUnique()),
  ),
  EbsOptimized: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EbsConfiguration" });

const Configuration = Schema.Struct({
  ConfigurationProperties: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Json),
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ]),
  ),
  Configurations: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<Configuration> => Configuration),
    ).check(Schema.isUnique()),
  ),
  Classification: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Configuration" });

const InstanceTypeConfig = Schema.Struct({
  BidPrice: Schema.optionalKey(Schema.String),
  WeightedCapacity: Schema.optionalKey(Schema.Int),
  EbsConfiguration: Schema.optionalKey(EbsConfiguration),
  Priority: Schema.optionalKey(Schema.Finite),
  BidPriceAsPercentageOfOnDemandPrice: Schema.optionalKey(Schema.Finite),
  CustomAmiId: Schema.optionalKey(Schema.String),
  Configurations: Schema.optionalKey(
    Schema.Array(Configuration).check(Schema.isUnique()),
  ),
  InstanceType: Schema.String,
}).annotate({ identifier: "InstanceTypeConfig" });

const Configuration_1 = Schema.Struct({
  ConfigurationProperties: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Json),
      Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
    ]),
  ),
  Configurations: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<Configuration_1> => Configuration_1),
    ).check(Schema.isUnique()),
  ),
  Classification: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Configuration_1" });

const InstanceTypeConfig_1 = Schema.Struct({
  BidPrice: Schema.optionalKey(Schema.String),
  WeightedCapacity: Schema.optionalKey(Schema.Int),
  EbsConfiguration: Schema.optionalKey(EbsConfiguration),
  Priority: Schema.optionalKey(Schema.Finite),
  BidPriceAsPercentageOfOnDemandPrice: Schema.optionalKey(Schema.Finite),
  CustomAmiId: Schema.optionalKey(Schema.String),
  Configurations: Schema.optionalKey(
    Schema.Array(Configuration_1).check(Schema.isUnique()),
  ),
  InstanceType: Schema.String,
}).annotate({ identifier: "InstanceTypeConfig_1" });

export type AWSInstanceFleetConfigProps =
  typeof AWSInstanceFleetConfigPropsSchema.Type;

export const AWSInstanceFleetConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "emr",
    resource: "instancefleetconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["LaunchSpecifications"],
        ["ClusterId"],
        ["InstanceFleetType"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSInstanceFleetConfigPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceFleetType: Schema.String,
    TargetOnDemandCapacity: Schema.optionalKey(Schema.Int),
    ClusterId: Schema.String,
    TargetSpotCapacity: Schema.optionalKey(Schema.Int),
    LaunchSpecifications: Schema.optionalKey(
      InstanceFleetProvisioningSpecifications,
    ),
    ResizeSpecifications: Schema.optionalKey(
      InstanceFleetResizingSpecifications,
    ),
    InstanceTypeConfigs: Schema.optionalKey(
      Schema.Array(InstanceTypeConfig).check(Schema.isUnique()),
    ),
    Name: Schema.optionalKey(Schema.String),
  }),
  AWSInstanceFleetConfigResourceSchema,
);

export type AWSInstanceFleetConfigOutputs =
  typeof AWSInstanceFleetConfigOutputsSchema.Type;

export const AWSInstanceFleetConfigOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSInstanceFleetConfigRequest =
  typeof AWSInstanceFleetConfigRequestSchema.Type;

export const AWSInstanceFleetConfigRequestSchema = Schema.Struct({
  InstanceFleetType: Schema.String,
  TargetOnDemandCapacity: Schema.optionalKey(Schema.Int),
  ClusterId: Schema.String,
  TargetSpotCapacity: Schema.optionalKey(Schema.Int),
  LaunchSpecifications: Schema.optionalKey(
    InstanceFleetProvisioningSpecifications,
  ),
  ResizeSpecifications: Schema.optionalKey(InstanceFleetResizingSpecifications),
  InstanceTypeConfigs: Schema.optionalKey(
    Schema.Array(InstanceTypeConfig_1).check(Schema.isUnique()),
  ),
  Name: Schema.optionalKey(Schema.String),
});

/**
 * The AWSInstanceFleetConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceFleetConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("emr"),
  resource: Schema.tag("instancefleetconfig"),
});

/**
 * The AWSInstanceFleetConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceFleetConfigResource<
  Props = AWSInstanceFleetConfigProps,
> extends ResourceDeclaration<
  typeof AWSInstanceFleetConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSInstanceFleetConfigOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInstanceFleetConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSInstanceFleetConfigOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSInstanceFleetConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceFleetConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInstanceFleetConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceFleetConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInstanceFleetConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceFleetConfigResource(fields);
}

/**
 * The AWSInstanceFleetConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstanceFleetConfig = Effect.fn("AWSInstanceFleetConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInstanceFleetConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInstanceFleetConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInstanceFleetConfigResourceTypeSchema,
      {
        propsSchema: AWSInstanceFleetConfigPropsSchema,
        requestSchema: AWSInstanceFleetConfigRequestSchema,
        outputsSchema: AWSInstanceFleetConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInstanceFleetConfigResource =
      createAWSInstanceFleetConfigDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

type SpotProvisioningSpecification = {
  readonly AllocationStrategy?: string;
  readonly TimeoutDurationMinutes: number;
  readonly TimeoutAction: string;
  readonly BlockDurationMinutes?: number;
};

type OnDemandCapacityReservationOptions = {
  readonly UsageStrategy?: string;
  readonly CapacityReservationResourceGroupArn?: string;
  readonly CapacityReservationPreference?: string;
};

type OnDemandProvisioningSpecification = {
  readonly CapacityReservationOptions?: OnDemandCapacityReservationOptions;
  readonly AllocationStrategy: string;
};

type InstanceFleetProvisioningSpecifications = {
  readonly SpotSpecification?: SpotProvisioningSpecification;
  readonly OnDemandSpecification?: OnDemandProvisioningSpecification;
};

type OnDemandResizingSpecification = {
  readonly CapacityReservationOptions?: OnDemandCapacityReservationOptions;
  readonly AllocationStrategy?: string;
  readonly TimeoutDurationMinutes?: number;
};

type SpotResizingSpecification = {
  readonly AllocationStrategy?: string;
  readonly TimeoutDurationMinutes?: number;
};

type InstanceFleetResizingSpecifications = {
  readonly OnDemandResizeSpecification?: OnDemandResizingSpecification;
  readonly SpotResizeSpecification?: SpotResizingSpecification;
};

type VolumeSpecification = {
  readonly SizeInGB: number;
  readonly Throughput?: number;
  readonly VolumeType: string;
  readonly Iops?: number;
};

type EbsBlockDeviceConfig = {
  readonly VolumeSpecification: VolumeSpecification;
  readonly VolumesPerInstance?: number;
};

type EbsConfiguration = {
  readonly EbsBlockDeviceConfigs?: globalThis.ReadonlyArray<EbsBlockDeviceConfig>;
  readonly EbsOptimized?: boolean;
};

type Configuration = {
  readonly ConfigurationProperties?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly Configurations?: globalThis.ReadonlyArray<Configuration>;
  readonly Classification?: string;
};

type InstanceTypeConfig = {
  readonly BidPrice?: string;
  readonly WeightedCapacity?: number;
  readonly EbsConfiguration?: EbsConfiguration;
  readonly Priority?: number;
  readonly BidPriceAsPercentageOfOnDemandPrice?: number;
  readonly CustomAmiId?: string;
  readonly Configurations?: globalThis.ReadonlyArray<Configuration>;
  readonly InstanceType: string;
};

type Configuration_1 = {
  readonly ConfigurationProperties?: {
    readonly [x: string]: string;
  };
  readonly Configurations?: globalThis.ReadonlyArray<Configuration_1>;
  readonly Classification?: string;
};

type InstanceTypeConfig_1 = {
  readonly BidPrice?: string;
  readonly WeightedCapacity?: number;
  readonly EbsConfiguration?: EbsConfiguration;
  readonly Priority?: number;
  readonly BidPriceAsPercentageOfOnDemandPrice?: number;
  readonly CustomAmiId?: string;
  readonly Configurations?: globalThis.ReadonlyArray<Configuration_1>;
  readonly InstanceType: string;
};
