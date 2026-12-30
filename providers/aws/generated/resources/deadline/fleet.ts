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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^([a-zA-Z][a-zA-Z0-9]{0,63}:)?amount(\\.[a-zA-Z][a-zA-Z0-9]{0,63})+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^([a-zA-Z][a-zA-Z0-9]{0,63}:)?attr(\\.[a-zA-Z][a-zA-Z0-9]{0,63})+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_]([a-zA-Z0-9_\\-]{0,99})$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^sp-[0-9a-f]{32}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^farm-[0-9a-f]{32}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):iam::\\d{12}:role(\\/[!-.0-~]+)*\\/[\\w+=,.@-]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^fleet-[0-9a-f]{32}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):deadline:[a-z0-9-]+:[0-9]+:farm\\/farm-[0-9a-z]{32}\\/fleet\\/fleet-[0-9a-z]{32}",
    "u",
  ),
);

const AutoScalingMode = Schema.Literals([
  "NO_SCALING",
  "EVENT_BASED_AUTO_SCALING",
]).annotate({ identifier: "AutoScalingMode" });

const CustomerManagedAutoScalingConfiguration = Schema.Struct({
  StandbyWorkerCount: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  WorkerIdleDurationSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  ScaleOutWorkersPerMinute: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
}).annotate({ identifier: "CustomerManagedAutoScalingConfiguration" });

const VCpuCountRange = Schema.Struct({
  Min: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10000),
  ),
  Max: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
}).annotate({ identifier: "VCpuCountRange" });

const MemoryMiBRange = Schema.Struct({
  Min: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(512),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  Max: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(512),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
}).annotate({ identifier: "MemoryMiBRange" });

const AcceleratorType = Schema.Literal("gpu").annotate({
  identifier: "AcceleratorType",
});

const AcceleratorCountRange = Schema.Struct({
  Min: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  Max: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
}).annotate({ identifier: "AcceleratorCountRange" });

const AcceleratorTotalMemoryMiBRange = Schema.Struct({
  Min: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  Max: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
}).annotate({ identifier: "AcceleratorTotalMemoryMiBRange" });

const CustomerManagedFleetOperatingSystemFamily = Schema.Literals([
  "WINDOWS",
  "LINUX",
  "MACOS",
]).annotate({ identifier: "CustomerManagedFleetOperatingSystemFamily" });

const CpuArchitectureType = Schema.Literals(["x86_64", "arm64"]).annotate({
  identifier: "CpuArchitectureType",
});

const FleetAmountCapability = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  Min: Schema.Finite,
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "FleetAmountCapability" });

const FleetAttributeCapability = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_3,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
}).annotate({ identifier: "FleetAttributeCapability" });

const CustomerManagedWorkerCapabilities = Schema.Struct({
  VCpuCount: VCpuCountRange,
  MemoryMiB: MemoryMiBRange,
  AcceleratorTypes: Schema.optionalKey(Schema.Array(AcceleratorType)),
  AcceleratorCount: Schema.optionalKey(AcceleratorCountRange),
  AcceleratorTotalMemoryMiB: Schema.optionalKey(AcceleratorTotalMemoryMiBRange),
  OsFamily: CustomerManagedFleetOperatingSystemFamily,
  CpuArchitectureType: CpuArchitectureType,
  CustomAmounts: Schema.optionalKey(
    Schema.Array(FleetAmountCapability).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(15),
    ),
  ),
  CustomAttributes: Schema.optionalKey(
    Schema.Array(FleetAttributeCapability).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(15),
    ),
  ),
}).annotate({ identifier: "CustomerManagedWorkerCapabilities" });

const TagPropagationMode = Schema.Literals([
  "NO_PROPAGATION",
  "PROPAGATE_TAGS_TO_WORKERS_AT_LAUNCH",
]).annotate({ identifier: "TagPropagationMode" });

const CustomerManagedFleetConfiguration = Schema.Struct({
  Mode: AutoScalingMode,
  AutoScalingConfiguration: Schema.optionalKey(
    CustomerManagedAutoScalingConfiguration,
  ),
  WorkerCapabilities: CustomerManagedWorkerCapabilities,
  StorageProfileId: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  TagPropagationMode: Schema.optionalKey(TagPropagationMode),
}).annotate({ identifier: "CustomerManagedFleetConfiguration" });

const ServiceManagedFleetOperatingSystemFamily = Schema.Literals([
  "LINUX",
  "WINDOWS",
]).annotate({ identifier: "ServiceManagedFleetOperatingSystemFamily" });

const Ec2EbsVolume = Schema.Struct({
  SizeGiB: Schema.optionalKey(Schema.Int),
  Iops: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(3000),
      Schema.isLessThanOrEqualTo(16000),
    ),
  ),
  ThroughputMiB: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(125),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
}).annotate({ identifier: "Ec2EbsVolume" });

const AcceleratorSelection = Schema.Struct({
  Name: Schema.Literals(["t4", "a10g", "l4", "l40s", "rtx-pro-server-6000"]),
  Runtime: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
}).annotate({ identifier: "AcceleratorSelection" });

const AcceleratorCapabilities = Schema.Struct({
  Selections: Schema.Array(AcceleratorSelection).check(Schema.isMinLength(1)),
  Count: Schema.optionalKey(AcceleratorCountRange),
}).annotate({ identifier: "AcceleratorCapabilities" });

const ServiceManagedEc2InstanceCapabilities = Schema.Struct({
  VCpuCount: VCpuCountRange,
  MemoryMiB: MemoryMiBRange,
  OsFamily: ServiceManagedFleetOperatingSystemFamily,
  CpuArchitectureType: CpuArchitectureType,
  RootEbsVolume: Schema.optionalKey(Ec2EbsVolume),
  AcceleratorCapabilities: Schema.optionalKey(AcceleratorCapabilities),
  AllowedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  ),
  ExcludedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  ),
  CustomAmounts: Schema.optionalKey(
    Schema.Array(FleetAmountCapability).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(15),
    ),
  ),
  CustomAttributes: Schema.optionalKey(
    Schema.Array(FleetAttributeCapability).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(15),
    ),
  ),
}).annotate({ identifier: "ServiceManagedEc2InstanceCapabilities" });

const Ec2MarketType = Schema.Literals([
  "on-demand",
  "spot",
  "wait-and-save",
]).annotate({ identifier: "Ec2MarketType" });

const ServiceManagedEc2InstanceMarketOptions = Schema.Struct({
  Type: Ec2MarketType,
}).annotate({ identifier: "ServiceManagedEc2InstanceMarketOptions" });

const VpcConfiguration = Schema.Struct({
  ResourceConfigurationArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ),
  ),
}).annotate({ identifier: "VpcConfiguration" });

const PersistentVolumeConfiguration = Schema.Struct({
  SizeGiB: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65536),
    ),
  ),
  Iops: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(100),
      Schema.isLessThanOrEqualTo(80000),
    ),
  ),
  ThroughputMiB: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(125),
      Schema.isLessThanOrEqualTo(2000),
    ),
  ),
  MountPath: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  LastUsedTtlHours: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(8760),
    ),
  ),
}).annotate({ identifier: "PersistentVolumeConfiguration" });

const ServiceManagedEc2AutoScalingConfiguration = Schema.Struct({
  StandbyWorkerCount: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  WorkerIdleDurationSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(86400),
    ),
  ),
  ScaleOutWorkersPerMinute: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
}).annotate({ identifier: "ServiceManagedEc2AutoScalingConfiguration" });

const ServiceManagedEc2FleetConfiguration = Schema.Struct({
  InstanceCapabilities: ServiceManagedEc2InstanceCapabilities,
  InstanceMarketOptions: ServiceManagedEc2InstanceMarketOptions,
  VpcConfiguration: Schema.optionalKey(VpcConfiguration),
  StorageProfileId: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  PersistentVolumeConfiguration: Schema.optionalKey(
    PersistentVolumeConfiguration,
  ),
  AutoScalingConfiguration: Schema.optionalKey(
    ServiceManagedEc2AutoScalingConfiguration,
  ),
}).annotate({ identifier: "ServiceManagedEc2FleetConfiguration" });

const FleetConfiguration = Schema.Union(
  [
    Schema.Struct({
      CustomerManaged: CustomerManagedFleetConfiguration,
    }).annotate({ title: "CustomerManaged" }),
    Schema.Struct({
      ServiceManagedEc2: ServiceManagedEc2FleetConfiguration,
    }).annotate({ title: "ServiceManagedEc2" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "FleetConfiguration" });

const HostConfiguration = Schema.Struct({
  ScriptBody: Schema.String.check(Schema.isMaxCodePoints(15000)),
  ScriptTimeoutSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(300),
      Schema.isLessThanOrEqualTo(3600),
    ),
  ),
}).annotate({ identifier: "HostConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Configuration: FleetConfiguration,
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
  FarmId: Schema.String.check(resourcePattern_5),
  HostConfiguration: Schema.optionalKey(HostConfiguration),
  MaxWorkerCount: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  MinWorkerCount: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  RoleArn: Schema.String.check(resourcePattern_6),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

const FleetCapabilities = Schema.Struct({
  Amounts: Schema.optionalKey(
    Schema.Array(FleetAmountCapability).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(15),
    ),
  ),
  Attributes: Schema.optionalKey(
    Schema.Array(FleetAttributeCapability).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(15),
    ),
  ),
}).annotate({ identifier: "FleetCapabilities" });

const FleetStatus = Schema.Literals([
  "ACTIVE",
  "CREATE_IN_PROGRESS",
  "UPDATE_IN_PROGRESS",
  "CREATE_FAILED",
  "UPDATE_FAILED",
  "SUSPENDED",
]).annotate({ identifier: "FleetStatus" });

export type AWSFleetProps = typeof AWSFleetPropsSchema.Type;

export const AWSFleetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "deadline",
  resource: "fleet",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["FarmId"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSFleetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFleetResourceSchema,
);

export type AWSFleetOutputs = typeof AWSFleetOutputsSchema.Type;

export const AWSFleetOutputsSchema = Schema.Struct({
  Capabilities: Schema.optionalKey(FleetCapabilities),
  FleetId: Schema.optionalKey(Schema.String.check(resourcePattern_7)),
  Status: Schema.optionalKey(FleetStatus),
  StatusMessage: Schema.optionalKey(Schema.String),
  WorkerCount: Schema.optionalKey(Schema.Int),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_8)),
});

export type AWSFleetRequest = typeof AWSFleetRequestSchema.Type;

export const AWSFleetRequestSchema = ResourceInputProperties;

/**
 * The AWSFleetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFleetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("deadline"),
  resource: Schema.tag("fleet"),
});

/**
 * The AWSFleetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFleetResource<
  Props = AWSFleetProps,
> extends ResourceDeclaration<typeof AWSFleetResourceTypeSchema.Type, Props> {
  /**
   * The Capabilities getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Capabilities() {
    return this.readOutput(
      "Capabilities",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.Capabilities),
    );
  }
  /**
   * The FleetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FleetId() {
    return this.readOutput(
      "FleetId",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.FleetId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.StatusMessage),
    );
  }
  /**
   * The WorkerCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkerCount() {
    return this.readOutput(
      "WorkerCount",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.WorkerCount),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFleetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFleetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFleetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFleetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFleetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFleetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFleetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFleetResource(fields);
}

/**
 * The AWSFleet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFleet = Effect.fn("AWSFleet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFleetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFleetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFleetResourceTypeSchema, {
    propsSchema: AWSFleetPropsSchema,
    requestSchema: AWSFleetRequestSchema,
    outputsSchema: AWSFleetOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFleetResource = createAWSFleetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
