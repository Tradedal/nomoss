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

interface RoutingConfigurationVersion {
  readonly StateMachineVersionArn: string;
  readonly Weight: number;
}

const RoutingConfigurationVersion = Schema.Struct({
  StateMachineVersionArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) that identifies one or two state machine versions defined in the routing configuration.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  Weight: Schema.Number.annotate({
    description:
      "The percentage of traffic you want to route to the state machine version. The sum of the weights in the routing configuration must be equal to 100.",
  })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
}).annotate({ identifier: "RoutingConfigurationVersion" });

interface DeploymentPreference {
  readonly StateMachineVersionArn: string;
  readonly Type: "LINEAR" | "ALL_AT_ONCE" | "CANARY";
  readonly Percentage?: number;
  readonly Interval?: number;
  readonly Alarms?: ReadonlyArray<string>;
}

const DeploymentPreference = Schema.Struct({
  StateMachineVersionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Type: Schema.Literals(["LINEAR", "ALL_AT_ONCE", "CANARY"]).annotate({
    description: "The type of deployment to perform.",
  }),
  Percentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of traffic to shift to the new version in each increment.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
  ),
  Interval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time in minutes between each traffic shifting increment.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2100).annotate({
          expected: "a value less than or equal to 2100",
        }),
      ),
  ),
  Alarms: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    )
      .annotate({
        description:
          "A list of CloudWatch alarm names that will be monitored during the deployment. The deployment will fail and rollback if any alarms go into ALARM state.",
      })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description: "The settings to enable gradual state machine deployments.",
  identifier: "DeploymentPreference",
});

type RoutingConfiguration = ReadonlyArray<RoutingConfigurationVersion>;

const RoutingConfiguration = Schema.Array(RoutingConfigurationVersion)
  .annotate({
    description:
      "The routing configuration of the alias. One or two versions can be mapped to an alias to split StartExecution requests of the same state machine.",
  })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxLength(2).annotate({
      expected: "a value with a length of at most 2",
    }),
  )
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "RoutingConfiguration",
    }),
  );

export interface AWSStateMachineAliasProps {
  readonly StateMachineArn?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly RoutingConfiguration?: RoutingConfiguration;
  readonly DeploymentPreference?: DeploymentPreference;
}

export const AWSStateMachineAliasResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "stepfunctions",
    resource: "statemachinealias",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSStateMachineAliasPropsSchema = annotateResourceSchema(
  Schema.Struct({
    StateMachineArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "The alias name." })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(80).annotate({
            expected: "a string with at most 80 code points",
          }),
        ),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "An optional description of the alias.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
    ),
    RoutingConfiguration: Schema.optionalKey(RoutingConfiguration),
    DeploymentPreference: Schema.optionalKey(DeploymentPreference),
  }),
  AWSStateMachineAliasResourceSchema,
);

export interface AWSStateMachineAliasOutputs {
  readonly Arn?: string;
}

export const AWSStateMachineAliasOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the alias." })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
  ),
});

export interface AWSStateMachineAliasRequest {
  readonly StateMachineArn?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly RoutingConfiguration?: RoutingConfiguration;
  readonly DeploymentPreference?: DeploymentPreference;
}

export const AWSStateMachineAliasRequestSchema = Schema.Struct({
  StateMachineArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The alias name." })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(80).annotate({
          expected: "a string with at most 80 code points",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "An optional description of the alias.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  RoutingConfiguration: Schema.optionalKey(RoutingConfiguration),
  DeploymentPreference: Schema.optionalKey(DeploymentPreference),
});

/**
 * The AWSStateMachineAliasRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSStateMachineAliasRelationshipIssues = [];

export const AWSStateMachineAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("stepfunctions"),
  resource: Schema.Literal("statemachinealias"),
});

/**
 * The AWSStateMachineAliasResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSStateMachineAliasResource<
  Props = AWSStateMachineAliasProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "stepfunctions";
  readonly resource: "statemachinealias";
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
        service: "stepfunctions",
        resource: "statemachinealias",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSStateMachineAliasOutputs>["Arn"] {
    const value: Required<AWSStateMachineAliasOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSStateMachineAliasOutputsSchema.fields.Arn),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSStateMachineAliasDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStateMachineAliasResource<Props> {
  const resource: AWSStateMachineAliasResource<Props> =
    new AWSStateMachineAliasResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSStateMachineAlias resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSStateMachineAlias = Effect.fn("AWSStateMachineAlias")(
  function* (input: { logicalId: string; props: AWSStateMachineAliasProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSStateMachineAliasPropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSStateMachineAliasResourceTypeSchema, {
      propsSchema: AWSStateMachineAliasPropsSchema,
      requestSchema: AWSStateMachineAliasRequestSchema,
      outputsSchema: AWSStateMachineAliasOutputsSchema,
      props,
    });

    const resource: AWSStateMachineAliasResource =
      createAWSStateMachineAliasDeclaration(key, props, declaration.outputs);

    return resource;
  },
);
