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

/**
 * The AWSEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("events"),
  resource: Schema.tag("endpoint"),
});

/**
 * The AWSEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEndpointResource<
  Props = AWSEndpointProps,
> extends ResourceDeclaration<
  typeof AWSEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.Arn),
    );
  }
  /**
   * The EndpointId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointId() {
    return this.readOutput(
      "EndpointId",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.EndpointId),
    );
  }
  /**
   * The EndpointUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointUrl() {
    return this.readOutput(
      "EndpointUrl",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.EndpointUrl),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.State),
    );
  }
  /**
   * The StateReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateReason() {
    return this.readOutput(
      "StateReason",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.StateReason),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEndpointResource(fields);
}

/**
 * The AWSEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEndpoint = Effect.fn("AWSEndpoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEndpointPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEndpointResourceTypeSchema,
    {
      propsSchema: AWSEndpointPropsSchema,
      requestSchema: AWSEndpointRequestSchema,
      outputsSchema: AWSEndpointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEndpointResource = createAWSEndpointDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
