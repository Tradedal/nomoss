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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?:arn:)[a-zA-Z+-=,._:/@]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^((aws\\/codebuild\\/([A-Za-z0-9._-]+|ami\\/[A-Za-z0-9._-]+):[A-Za-z0-9._-]+)|ami-[a-z0-9]{1,1020})$",
    "u",
  ),
);

const VpcConfig = Schema.Struct({
  VpcId: Schema.optionalKey(Schema.String),
  Subnets: Schema.optionalKey(Schema.Array(Schema.String)),
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "VpcConfig" });

const FleetProxyRule = Schema.Struct({
  Type: Schema.optionalKey(Schema.Literals(["DOMAIN", "IP"])),
  Effect: Schema.optionalKey(Schema.Literals(["ALLOW", "DENY"])),
  Entities: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "FleetProxyRule" });

const ProxyConfiguration = Schema.Struct({
  DefaultBehavior: Schema.optionalKey(
    Schema.Literals(["ALLOW_ALL", "DENY_ALL"]),
  ),
  OrderedProxyRules: Schema.optionalKey(Schema.Array(FleetProxyRule)),
}).annotate({ identifier: "ProxyConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 255 Unicode characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({ identifier: "Tag" });

const TargetTrackingScalingConfiguration = Schema.Struct({
  MetricType: Schema.optionalKey(Schema.Literal("FLEET_UTILIZATION_RATE")),
  TargetValue: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "TargetTrackingScalingConfiguration" });

const ScalingConfigurationInput = Schema.Struct({
  MaxCapacity: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  ScalingType: Schema.optionalKey(Schema.Literal("TARGET_TRACKING_SCALING")),
  TargetTrackingScalingConfigs: Schema.optionalKey(
    Schema.Array(TargetTrackingScalingConfiguration),
  ),
}).annotate({ identifier: "ScalingConfigurationInput" });

const ComputeConfiguration = Schema.Struct({
  vCpu: Schema.optionalKey(Schema.Int),
  memory: Schema.optionalKey(Schema.Int),
  disk: Schema.optionalKey(Schema.Int),
  machineType: Schema.optionalKey(Schema.Literals(["GENERAL", "NVME"])),
  instanceType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ComputeConfiguration" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(2), Schema.isMaxCodePoints(128)),
  ),
  BaseCapacity: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  EnvironmentType: Schema.optionalKey(
    Schema.Literals([
      "WINDOWS_SERVER_2019_CONTAINER",
      "WINDOWS_SERVER_2022_CONTAINER",
      "LINUX_CONTAINER",
      "LINUX_GPU_CONTAINER",
      "ARM_CONTAINER",
      "MAC_ARM",
      "LINUX_EC2",
      "ARM_EC2",
      "WINDOWS_EC2",
    ]),
  ),
  ComputeType: Schema.optionalKey(
    Schema.Literals([
      "BUILD_GENERAL1_SMALL",
      "BUILD_GENERAL1_MEDIUM",
      "BUILD_GENERAL1_LARGE",
      "BUILD_GENERAL1_XLARGE",
      "BUILD_GENERAL1_2XLARGE",
      "ATTRIBUTE_BASED_COMPUTE",
      "CUSTOM_INSTANCE_TYPE",
    ]),
  ),
  OverflowBehavior: Schema.optionalKey(Schema.Literals(["QUEUE", "ON_DEMAND"])),
  FleetServiceRole: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  FleetVpcConfig: Schema.optionalKey(VpcConfig),
  FleetProxyConfiguration: Schema.optionalKey(ProxyConfiguration),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  ImageId: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  ScalingConfiguration: Schema.optionalKey(ScalingConfigurationInput),
  ComputeConfiguration: Schema.optionalKey(ComputeConfiguration),
});

export type AWSFleetProps = typeof AWSFleetPropsSchema.Type;

export const AWSFleetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "codebuild",
  resource: "fleet",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSFleetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFleetResourceSchema,
);

export type AWSFleetOutputs = typeof AWSFleetOutputsSchema.Type;

export const AWSFleetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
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
  service: Schema.tag("codebuild"),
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
