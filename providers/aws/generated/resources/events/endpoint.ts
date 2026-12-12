// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:route53:::healthcheck\\/[\\-a-z0-9]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\-a-z0-9]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:events:[a-z]+-[a-z-]+-\\d+:\\d{12}:event-bus\\/[\\w.-]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^(https:\\/\\/)?[\\.\\-a-z0-9]+$", "u"),
);

const resourcePattern_10 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const HealthCheck = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1600),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws([a-z]|-)*:route53:::healthcheck\\/[\\-a-z0-9]+$",
    identifier: "HealthCheck",
  }),
);

const Primary = Schema.Struct({ HealthCheck: HealthCheck }).annotate({
  identifier: "Primary",
});

const Route = Schema.String.check(
  Schema.isMinCodePoints(9),
  Schema.isMaxCodePoints(20),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[\\-a-z0-9]+$",
    identifier: "Route",
  }),
);

const Secondary = Schema.Struct({ Route: Route }).annotate({
  identifier: "Secondary",
});

const FailoverConfig = Schema.Struct({
  Primary: Primary,
  Secondary: Secondary,
}).annotate({ identifier: "FailoverConfig" });

const RoutingConfig = Schema.Struct({
  FailoverConfig: FailoverConfig,
}).annotate({ identifier: "RoutingConfig" });

const ReplicationState = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "ReplicationState",
});

const ReplicationConfig = Schema.Struct({ State: ReplicationState }).annotate({
  identifier: "ReplicationConfig",
});

const EventBusArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(512),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[a-z-]*:events:[a-z]+-[a-z-]+-\\d+:\\d{12}:event-bus\\/[\\w.-]+$",
    identifier: "EventBusArn",
  }),
);

const EndpointEventBus = Schema.Struct({ EventBusArn: EventBusArn }).annotate({
  identifier: "EndpointEventBus",
});

const EventBuses = Schema.Array(EndpointEventBus).check(
  Schema.isMinLength(2),
  Schema.isMaxLength(2).annotate({
    expected: "a value with a length of at most 2",
    identifier: "EventBuses",
  }),
);

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_6),
  ),
  RoutingConfig: RoutingConfig,
  ReplicationConfig: Schema.optionalKey(ReplicationConfig),
  EventBuses: EventBuses,
});

export type AWSEndpointProps = typeof AWSEndpointPropsSchema.Type;

export const AWSEndpointResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "events",
  resource: "endpoint",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEndpointResourceSchema,
);

export type AWSEndpointOutputs = typeof AWSEndpointOutputsSchema.Type;

export const AWSEndpointOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1600),
      resourcePattern_7,
    ),
  ),
  EndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_8,
    ),
  ),
  EndpointUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_9,
    ),
  ),
  State: Schema.optionalKey(
    Schema.Literals([
      "ACTIVE",
      "CREATING",
      "UPDATING",
      "DELETING",
      "CREATE_FAILED",
      "UPDATE_FAILED",
    ]),
  ),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_10,
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
});

export type AWSEndpointRequest = typeof AWSEndpointRequestSchema.Type;

export const AWSEndpointRequestSchema = ResourceInputProperties;

export const AWSEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("endpoint"),
});

/**
 * The AWSEndpointResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSEndpointResource<
  Props = AWSEndpointProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "events";
  readonly resource: "endpoint";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "events",
        resource: "endpoint",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSEndpointOutputs>["Arn"] {
    const value: Required<AWSEndpointOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSEndpointOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The EndpointId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get EndpointId(): Required<AWSEndpointOutputs>["EndpointId"] {
    const value: Required<AWSEndpointOutputs>["EndpointId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "EndpointId",
        Schema.requiredKey(AWSEndpointOutputsSchema.fields.EndpointId),
      );
    return value;
  }
  /**
   * The EndpointUrl getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get EndpointUrl(): Required<AWSEndpointOutputs>["EndpointUrl"] {
    const value: Required<AWSEndpointOutputs>["EndpointUrl"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "EndpointUrl",
        Schema.requiredKey(AWSEndpointOutputsSchema.fields.EndpointUrl),
      );
    return value;
  }
  /**
   * The State getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get State(): Required<AWSEndpointOutputs>["State"] {
    const value: Required<AWSEndpointOutputs>["State"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "State",
        Schema.requiredKey(AWSEndpointOutputsSchema.fields.State),
      );
    return value;
  }
  /**
   * The StateReason getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get StateReason(): Required<AWSEndpointOutputs>["StateReason"] {
    const value: Required<AWSEndpointOutputs>["StateReason"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "StateReason",
        Schema.requiredKey(AWSEndpointOutputsSchema.fields.StateReason),
      );
    return value;
  }
  /**
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Name(): Required<AWSEndpointOutputs>["Name"] {
    const value: Required<AWSEndpointOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSEndpointOutputsSchema.fields.Name),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSEndpointOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSEndpointDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSEndpointDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEndpointResource<Props> {
  const resource: AWSEndpointResource<Props> = new AWSEndpointResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSEndpoint = Effect.fn("AWSEndpoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSEndpointPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSEndpointResourceTypeSchema, {
    propsSchema: AWSEndpointPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSEndpointRequestSchema,
    outputsSchema: AWSEndpointOutputsSchema,
    props,
  });
  const resource: AWSEndpointResource = createAWSEndpointDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
