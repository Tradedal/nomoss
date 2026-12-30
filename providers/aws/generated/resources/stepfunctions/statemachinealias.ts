// Generated from the CloudFormation Registry resource schema. Do not edit.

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

/**
 * The AWSStateMachineAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStateMachineAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("stepfunctions"),
  resource: Schema.tag("statemachinealias"),
});

/**
 * The AWSStateMachineAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStateMachineAliasResource<
  Props = AWSStateMachineAliasProps,
> extends ResourceDeclaration<
  typeof AWSStateMachineAliasResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSStateMachineAliasOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStateMachineAliasOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStateMachineAliasOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStateMachineAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStateMachineAliasDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStateMachineAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStateMachineAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStateMachineAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStateMachineAliasResource(fields);
}

/**
 * The AWSStateMachineAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStateMachineAlias = Effect.fn("AWSStateMachineAlias")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStateMachineAliasProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSStateMachineAliasPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStateMachineAliasResourceTypeSchema,
      {
        propsSchema: AWSStateMachineAliasPropsSchema,
        requestSchema: AWSStateMachineAliasRequestSchema,
        outputsSchema: AWSStateMachineAliasOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStateMachineAliasResource =
      createAWSStateMachineAliasDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
