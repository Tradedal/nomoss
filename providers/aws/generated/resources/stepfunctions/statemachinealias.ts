// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const RoutingConfigurationVersion = Schema.Struct({
  StateMachineVersionArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) that identifies one or two state machine versions defined in the routing configuration.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  Weight: Schema.Number.annotate({
    description:
      "The percentage of traffic you want to route to the state machine version. The sum of the weights in the routing configuration must be equal to 100.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({ identifier: "RoutingConfigurationVersion" });

const RoutingConfiguration = Schema.Array(RoutingConfigurationVersion)
  .annotate({
    description:
      "The routing configuration of the alias. One or two versions can be mapped to an alias to split StartExecution requests of the same state machine.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "RoutingConfiguration",
    }),
  );

const DeploymentPreference = Schema.Struct({
  StateMachineVersionArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  Type: Schema.Literals(["LINEAR", "ALL_AT_ONCE", "CANARY"]).annotate({
    description: "The type of deployment to perform.",
  }),
  Percentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of traffic to shift to the new version in each increment.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(99),
    ),
  ),
  Interval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time in minutes between each traffic shifting increment.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2100),
    ),
  ),
  Alarms: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    )
      .annotate({
        description:
          "A list of CloudWatch alarm names that will be monitored during the deployment. The deployment will fail and rollback if any alarms go into ALARM state.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  ),
}).annotate({
  description: "The settings to enable gradual state machine deployments.",
  identifier: "DeploymentPreference",
});

const ResourceInputProperties = Schema.Struct({
  StateMachineArn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The alias name." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(80),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "An optional description of the alias.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  RoutingConfiguration: Schema.optionalKey(RoutingConfiguration),
  DeploymentPreference: Schema.optionalKey(DeploymentPreference),
});

export type AWSStateMachineAliasProps =
  typeof AWSStateMachineAliasPropsSchema.Type;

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
  ResourceInputProperties,
  AWSStateMachineAliasResourceSchema,
);

export type AWSStateMachineAliasOutputs =
  typeof AWSStateMachineAliasOutputsSchema.Type;

export const AWSStateMachineAliasOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the alias." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
  ),
});

export type AWSStateMachineAliasRequest =
  typeof AWSStateMachineAliasRequestSchema.Type;

export const AWSStateMachineAliasRequestSchema = ResourceInputProperties;

export const AWSStateMachineAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("stepfunctions"),
  resource: Schema.Literal("statemachinealias"),
});

/**
 * The AWSStateMachineAliasResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSStateMachineAliasOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSStateMachineAliasOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSStateMachineAliasDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSStateMachineAlias = Effect.fn("AWSStateMachineAlias")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSStateMachineAliasProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSStateMachineAliasPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSStateMachineAliasResourceTypeSchema, {
      propsSchema: AWSStateMachineAliasPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSStateMachineAliasRequestSchema,
      outputsSchema: AWSStateMachineAliasOutputsSchema,
      props,
    });
    const resource: AWSStateMachineAliasResource =
      createAWSStateMachineAliasDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
