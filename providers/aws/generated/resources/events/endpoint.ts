// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

type HealthCheck = string;

const HealthCheck = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws([a-z]|-)*:route53:::healthcheck\\/[\\-a-z0-9]+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws([a-z]|-)*:route53:::healthcheck\\/[\\-a-z0-9]+$",
      identifier: "HealthCheck",
    }),
  );

type Route = string;

const Route = Schema.String.check(
  Schema.isMinCodePoints(9).annotate({
    expected: "a string with at least 9 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^[\\-a-z0-9]+$", "u")).annotate({
      expected: "a string matching the RegExp ^[\\-a-z0-9]+$",
      identifier: "Route",
    }),
  );

type ReplicationState = "ENABLED" | "DISABLED";

const ReplicationState = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "ReplicationState",
});

type EventBusArn = string;

const EventBusArn = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws[a-z-]*:events:[a-z]+-[a-z-]+-\\d+:\\d{12}:event-bus\\/[\\w.-]+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws[a-z-]*:events:[a-z]+-[a-z-]+-\\d+:\\d{12}:event-bus\\/[\\w.-]+$",
      identifier: "EventBusArn",
    }),
  );

interface Primary {
  readonly HealthCheck: HealthCheck;
}

const Primary = Schema.Struct({ HealthCheck: HealthCheck }).annotate({
  identifier: "Primary",
});

interface Secondary {
  readonly Route: Route;
}

const Secondary = Schema.Struct({ Route: Route }).annotate({
  identifier: "Secondary",
});

interface ReplicationConfig {
  readonly State: ReplicationState;
}

const ReplicationConfig = Schema.Struct({ State: ReplicationState }).annotate({
  identifier: "ReplicationConfig",
});

interface EndpointEventBus {
  readonly EventBusArn: EventBusArn;
}

const EndpointEventBus = Schema.Struct({ EventBusArn: EventBusArn }).annotate({
  identifier: "EndpointEventBus",
});

interface FailoverConfig {
  readonly Primary: Primary;
  readonly Secondary: Secondary;
}

const FailoverConfig = Schema.Struct({
  Primary: Primary,
  Secondary: Secondary,
}).annotate({ identifier: "FailoverConfig" });

type EventBuses = ReadonlyArray<EndpointEventBus>;

const EventBuses = Schema.Array(EndpointEventBus)
  .check(
    Schema.isMinLength(2).annotate({
      expected: "a value with a length of at least 2",
    }),
  )
  .check(
    Schema.isMaxLength(2).annotate({
      expected: "a value with a length of at most 2",
      identifier: "EventBuses",
    }),
  );

interface RoutingConfig {
  readonly FailoverConfig: FailoverConfig;
}

const RoutingConfig = Schema.Struct({
  FailoverConfig: FailoverConfig,
}).annotate({ identifier: "RoutingConfig" });

export interface AWSEndpointProps {
  readonly Name?: string;
  readonly RoleArn?: string;
  readonly Description?: string;
  readonly RoutingConfig: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses: EventBuses;
}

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
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
          }),
        ),
    ),
    RoleArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
          }),
        ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ).check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
    ),
    RoutingConfig: RoutingConfig,
    ReplicationConfig: Schema.optionalKey(ReplicationConfig),
    EventBuses: EventBuses,
  }),
  AWSEndpointResourceSchema,
);

export interface AWSEndpointOutputs {
  readonly Arn?: string;
  readonly EndpointId?: string;
  readonly EndpointUrl?: string;
  readonly State?:
    | "ACTIVE"
    | "CREATING"
    | "UPDATING"
    | "DELETING"
    | "CREATE_FAILED"
    | "UPDATE_FAILED";
  readonly StateReason?: string;
  readonly Name?: string;
}

export const AWSEndpointOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  EndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$",
        }),
      ),
  ),
  EndpointUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(https:\\/\\/)?[\\.\\-a-z0-9]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(https:\\/\\/)?[\\.\\-a-z0-9]+$",
        }),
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
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
});

export interface AWSEndpointRequest {
  readonly Name?: string;
  readonly RoleArn?: string;
  readonly Description?: string;
  readonly RoutingConfig: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses: EventBuses;
}

export const AWSEndpointRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
        expected: "a string matching the RegExp .*",
      }),
    ),
  ),
  RoutingConfig: RoutingConfig,
  ReplicationConfig: Schema.optionalKey(ReplicationConfig),
  EventBuses: EventBuses,
});

/**
 * The AWSEndpointRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSEndpointRelationshipIssues = [];

export const AWSEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("endpoint"),
});

/**
 * The AWSEndpointResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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

/**
 * The AWSEndpoint resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSEndpoint = Effect.fn("AWSEndpoint")(function* (input: {
  logicalId: string;
  props: AWSEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSEndpointPropsSchema)(input.props);

  yield* declaration.registerEntity(AWSEndpointResourceTypeSchema, {
    propsSchema: AWSEndpointPropsSchema,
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
