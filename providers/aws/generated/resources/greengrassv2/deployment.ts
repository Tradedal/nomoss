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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\\/.+",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\\/.+", "u"),
);

const resourcePattern_4 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const ComponentConfigurationUpdate = Schema.Struct({
  Merge: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(10485760),
    ),
  ),
  Reset: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(256))),
  ),
}).annotate({ identifier: "ComponentConfigurationUpdate" });

const SystemResourceLimits = Schema.Struct({
  Memory: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9223372036854772000),
    ),
  ),
  Cpus: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "SystemResourceLimits" });

const ComponentRunWith = Schema.Struct({
  PosixUser: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  SystemResourceLimits: Schema.optionalKey(SystemResourceLimits),
  WindowsUser: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({ identifier: "ComponentRunWith" });

const ComponentDeploymentSpecification = Schema.Struct({
  ComponentVersion: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  ConfigurationUpdate: Schema.optionalKey(ComponentConfigurationUpdate),
  RunWith: Schema.optionalKey(ComponentRunWith),
}).annotate({ identifier: "ComponentDeploymentSpecification" });

const ResourceInputProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  ComponentDeploymentSpecification,
);

const NumberOfThings = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(2147483647).annotate({
    expected: "a value less than or equal to 2147483647",
    identifier: "NumberOfThings",
  }),
);

const IoTJobRateIncreaseCriteria = Schema.Union(
  [
    Schema.Struct({
      NumberOfNotifiedThings: Schema.optionalKey(NumberOfThings),
    }),
    Schema.Struct({
      NumberOfSucceededThings: Schema.optionalKey(NumberOfThings),
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IoTJobRateIncreaseCriteria" });

const IoTJobExponentialRolloutRate = Schema.Struct({
  BaseRatePerMinute: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  ),
  IncrementFactor: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5),
  ),
  RateIncreaseCriteria: IoTJobRateIncreaseCriteria,
}).annotate({ identifier: "IoTJobExponentialRolloutRate" });

const IoTJobExecutionsRolloutConfig = Schema.Struct({
  ExponentialRate: Schema.optionalKey(IoTJobExponentialRolloutRate),
  MaximumPerMinute: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
}).annotate({ identifier: "IoTJobExecutionsRolloutConfig" });

const IoTJobAbortCriteria = Schema.Struct({
  FailureType: Schema.Literals(["FAILED", "REJECTED", "TIMED_OUT", "ALL"]),
  Action: Schema.Literal("CANCEL"),
  ThresholdPercentage: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ),
  MinNumberOfExecutedThings: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
}).annotate({ identifier: "IoTJobAbortCriteria" });

const IoTJobAbortConfig = Schema.Struct({
  CriteriaList: Schema.Array(IoTJobAbortCriteria).check(Schema.isMinLength(1)),
}).annotate({ identifier: "IoTJobAbortConfig" });

const IoTJobTimeoutConfig = Schema.Struct({
  InProgressTimeoutInMinutes: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
}).annotate({ identifier: "IoTJobTimeoutConfig" });

const DeploymentIoTJobConfiguration = Schema.Struct({
  JobExecutionsRolloutConfig: Schema.optionalKey(IoTJobExecutionsRolloutConfig),
  AbortConfig: Schema.optionalKey(IoTJobAbortConfig),
  TimeoutConfig: Schema.optionalKey(IoTJobTimeoutConfig),
}).annotate({ identifier: "DeploymentIoTJobConfiguration" });

const DeploymentComponentUpdatePolicy = Schema.Struct({
  TimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  Action: Schema.optionalKey(
    Schema.Literals(["NOTIFY_COMPONENTS", "SKIP_NOTIFY_COMPONENTS"]),
  ),
}).annotate({ identifier: "DeploymentComponentUpdatePolicy" });

const DeploymentConfigurationValidationPolicy = Schema.Struct({
  TimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
}).annotate({ identifier: "DeploymentConfigurationValidationPolicy" });

const DeploymentPolicies = Schema.Struct({
  FailureHandlingPolicy: Schema.optionalKey(
    Schema.Literals(["ROLLBACK", "DO_NOTHING"]),
  ),
  ComponentUpdatePolicy: Schema.optionalKey(DeploymentComponentUpdatePolicy),
  ConfigurationValidationPolicy: Schema.optionalKey(
    DeploymentConfigurationValidationPolicy,
  ),
}).annotate({ identifier: "DeploymentPolicies" });

export type AWSDeploymentProps = typeof AWSDeploymentPropsSchema.Type;

export const AWSDeploymentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "greengrassv2",
  resource: "deployment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["TargetArn"],
      ["ParentTargetArn"],
      ["DeploymentName"],
      ["Components"],
      ["IotJobConfiguration"],
      ["DeploymentPolicies"],
    ],
  },
  primaryIdentifier: ["/properties/DeploymentId"],
});

export const AWSDeploymentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    TargetArn: Schema.String.check(resourcePattern_2),
    ParentTargetArn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
    DeploymentName: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ),
    Components: Schema.optionalKey(ResourceInputProperties),
    IotJobConfiguration: Schema.optionalKey(DeploymentIoTJobConfiguration),
    DeploymentPolicies: Schema.optionalKey(DeploymentPolicies),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_4),
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(256)),
          ResourceOutputSchema(
            Schema.String.check(Schema.isMaxCodePoints(256)),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ).check(Schema.isMaxProperties(200)),
    ),
  }),
  AWSDeploymentResourceSchema,
);

export type AWSDeploymentOutputs = typeof AWSDeploymentOutputsSchema.Type;

export const AWSDeploymentOutputsSchema = Schema.Struct({
  DeploymentId: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
});

export type AWSDeploymentRequest = typeof AWSDeploymentRequestSchema.Type;

export const AWSDeploymentRequestSchema = Schema.Struct({
  TargetArn: Schema.String.check(resourcePattern_2),
  ParentTargetArn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  DeploymentName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Components: Schema.optionalKey(ResourceInputProperties),
  IotJobConfiguration: Schema.optionalKey(DeploymentIoTJobConfiguration),
  DeploymentPolicies: Schema.optionalKey(DeploymentPolicies),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_4),
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).check(Schema.isMaxProperties(200)),
  ),
});

/**
 * The AWSDeploymentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeploymentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrassv2"),
  resource: Schema.tag("deployment"),
});

/**
 * The AWSDeploymentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeploymentResource<
  Props = AWSDeploymentProps,
> extends ResourceDeclaration<
  typeof AWSDeploymentResourceTypeSchema.Type,
  Props
> {
  /**
   * The DeploymentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeploymentId() {
    return this.readOutput(
      "DeploymentId",
      Schema.requiredKey(AWSDeploymentOutputsSchema.fields.DeploymentId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeploymentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeploymentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeploymentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeploymentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeploymentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeploymentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeploymentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeploymentResource(fields);
}

/**
 * The AWSDeployment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeployment = Effect.fn("AWSDeployment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDeploymentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDeploymentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDeploymentResourceTypeSchema,
    {
      propsSchema: AWSDeploymentPropsSchema,
      requestSchema: AWSDeploymentRequestSchema,
      outputsSchema: AWSDeploymentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDeploymentResource = createAWSDeploymentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
