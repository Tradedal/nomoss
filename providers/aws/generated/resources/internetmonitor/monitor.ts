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
  new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(\\d{12})$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    "u",
  ),
);

const MonitorConfigState = Schema.Literals([
  "PENDING",
  "ACTIVE",
  "INACTIVE",
  "ERROR",
]).annotate({ identifier: "MonitorConfigState" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "The metadata that you apply to the cluster to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.",
  identifier: "Tag",
});

const S3Config = Schema.Struct({
  BucketName: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(3)),
  ),
  BucketPrefix: Schema.optionalKey(Schema.String),
  LogDeliveryStatus: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]),
  ),
}).annotate({ identifier: "S3Config" });

const InternetMeasurementsLogDelivery = Schema.Struct({
  S3Config: Schema.optionalKey(S3Config),
}).annotate({ identifier: "InternetMeasurementsLogDelivery" });

const LocalHealthEventsConfig = Schema.Struct({
  Status: Schema.optionalKey(Schema.Literals(["ENABLED", "DISABLED"])),
  HealthScoreThreshold: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  MinTrafficImpact: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ identifier: "LocalHealthEventsConfig" });

const HealthEventsConfig = Schema.Struct({
  AvailabilityScoreThreshold: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  PerformanceScoreThreshold: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  AvailabilityLocalHealthEventsConfig: Schema.optionalKey(
    LocalHealthEventsConfig,
  ),
  PerformanceLocalHealthEventsConfig: Schema.optionalKey(
    LocalHealthEventsConfig,
  ),
}).annotate({ identifier: "HealthEventsConfig" });

const ResourceInputProperties = Schema.Struct({
  MonitorName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  LinkedAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
  IncludeLinkedAccounts: Schema.optionalKey(Schema.Boolean),
  Resources: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
  ),
  ResourcesToAdd: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
      ),
    ),
  ),
  ResourcesToRemove: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
      ),
    ),
  ),
  Status: Schema.optionalKey(MonitorConfigState),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  MaxCityNetworksToMonitor: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(500000),
    ),
  ),
  TrafficPercentageToMonitor: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  InternetMeasurementsLogDelivery: Schema.optionalKey(
    InternetMeasurementsLogDelivery,
  ),
  HealthEventsConfig: Schema.optionalKey(HealthEventsConfig),
});

const Iso8601UTC = Schema.String.annotate({
  description:
    "The date value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ssZ)",
}).check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    identifier: "iso8601UTC",
  }),
);

const MonitorProcessingStatusCode = Schema.Literals([
  "OK",
  "INACTIVE",
  "COLLECTING_DATA",
  "INSUFFICIENT_DATA",
  "FAULT_SERVICE",
  "FAULT_ACCESS_CLOUDWATCH",
]).annotate({ identifier: "MonitorProcessingStatusCode" });

export type AWSMonitorProps = typeof AWSMonitorPropsSchema.Type;

export const AWSMonitorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "internetmonitor",
  resource: "monitor",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["MonitorName"]],
  },
  primaryIdentifier: ["/properties/MonitorName"],
});

export const AWSMonitorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMonitorResourceSchema,
);

export type AWSMonitorOutputs = typeof AWSMonitorOutputsSchema.Type;

export const AWSMonitorOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(Iso8601UTC),
  ModifiedAt: Schema.optionalKey(Iso8601UTC),
  MonitorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(512),
      resourcePattern_3,
    ),
  ),
  ProcessingStatus: Schema.optionalKey(MonitorProcessingStatusCode),
  ProcessingStatusInfo: Schema.optionalKey(Schema.String),
  MonitorName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
});

export type AWSMonitorRequest = typeof AWSMonitorRequestSchema.Type;

export const AWSMonitorRequestSchema = ResourceInputProperties;

/**
 * The AWSMonitorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMonitorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("internetmonitor"),
  resource: Schema.tag("monitor"),
});

/**
 * The AWSMonitorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMonitorResource<
  Props = AWSMonitorProps,
> extends ResourceDeclaration<typeof AWSMonitorResourceTypeSchema.Type, Props> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSMonitorOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSMonitorOutputsSchema.fields.ModifiedAt),
    );
  }
  /**
   * The MonitorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MonitorArn() {
    return this.readOutput(
      "MonitorArn",
      Schema.requiredKey(AWSMonitorOutputsSchema.fields.MonitorArn),
    );
  }
  /**
   * The ProcessingStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProcessingStatus() {
    return this.readOutput(
      "ProcessingStatus",
      Schema.requiredKey(AWSMonitorOutputsSchema.fields.ProcessingStatus),
    );
  }
  /**
   * The ProcessingStatusInfo getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProcessingStatusInfo() {
    return this.readOutput(
      "ProcessingStatusInfo",
      Schema.requiredKey(AWSMonitorOutputsSchema.fields.ProcessingStatusInfo),
    );
  }
  /**
   * The MonitorName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MonitorName() {
    return this.readOutput(
      "MonitorName",
      AWSMonitorOutputsSchema.fields.MonitorName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMonitorOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSMonitorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMonitorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMonitorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMonitorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMonitorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMonitorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMonitorResource(fields);
}

/**
 * The AWSMonitor function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMonitor = Effect.fn("AWSMonitor")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMonitorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMonitorPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMonitorResourceTypeSchema,
    {
      propsSchema: AWSMonitorPropsSchema,
      requestSchema: AWSMonitorRequestSchema,
      outputsSchema: AWSMonitorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMonitorResource = createAWSMonitorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
