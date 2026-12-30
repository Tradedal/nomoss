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

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }),
  ),
}).annotate({
  description:
    "Metadata to assign to the deployment strategy. Tags help organize and categorize your AWS AppConfig resources. Each tag consists of a key and an optional value, both of which you define.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DeploymentDurationInMinutes: Schema.Number.annotate({
    description: "Total amount of time for a deployment to last.",
  }).check(Schema.isFinite()),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the deployment strategy.",
    }),
  ),
  FinalBakeTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the amount of time AWS AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AWS AppConfig rolls back the deployment. You must configure permissions for AWS AppConfig to roll back based on CloudWatch alarms. For more information, see Configuring permissions for rollback based on Amazon CloudWatch alarms in the AWS AppConfig User Guide.",
    }).check(Schema.isFinite()),
  ),
  GrowthFactor: Schema.Number.annotate({
    description:
      "The percentage of targets to receive a deployed configuration during each interval.",
  }).check(Schema.isFinite()),
  GrowthType: Schema.optionalKey(
    Schema.Literals(["EXPONENTIAL", "LINEAR"]).annotate({
      description:
        "The algorithm used to define how percentage grows over time. AWS AppConfig supports the following growth types:\n\nLinear: For this type, AWS AppConfig processes the deployment by dividing the total number of targets by the value specified for Step percentage. For example, a linear deployment that uses a Step percentage of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.\n\nExponential: For this type, AWS AppConfig processes the deployment exponentially using the following formula: G*(2^N). In this formula, G is the growth factor specified by the user and N is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:\n\n2*(2^0)\n\n2*(2^1)\n\n2*(2^2)\n\nExpressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "A name for the deployment strategy.",
  }),
  ReplicateTo: Schema.Literals(["NONE", "SSM_DOCUMENT"]).annotate({
    description:
      "Save the deployment strategy to a Systems Manager (SSM) document.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Assigns metadata to an AWS AppConfig resource. Tags help organize and categorize your AWS AppConfig resources. Each tag consists of a key and an optional value, both of which you define. You can specify a maximum of 50 tags for a resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSDeploymentStrategyProps =
  typeof AWSDeploymentStrategyPropsSchema.Type;

export const AWSDeploymentStrategyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appconfig",
    resource: "deploymentstrategy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["ReplicateTo"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDeploymentStrategyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDeploymentStrategyResourceSchema,
);

export type AWSDeploymentStrategyOutputs =
  typeof AWSDeploymentStrategyOutputsSchema.Type;

export const AWSDeploymentStrategyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The deployment strategy ID." }),
  ),
});

export type AWSDeploymentStrategyRequest =
  typeof AWSDeploymentStrategyRequestSchema.Type;

export const AWSDeploymentStrategyRequestSchema = ResourceInputProperties;

/**
 * The AWSDeploymentStrategyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeploymentStrategyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appconfig"),
  resource: Schema.tag("deploymentstrategy"),
});

/**
 * The AWSDeploymentStrategyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeploymentStrategyResource<
  Props = AWSDeploymentStrategyProps,
> extends ResourceDeclaration<
  typeof AWSDeploymentStrategyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDeploymentStrategyOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeploymentStrategyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDeploymentStrategyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDeploymentStrategyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeploymentStrategyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeploymentStrategyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeploymentStrategyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeploymentStrategyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeploymentStrategyResource(fields);
}

/**
 * The AWSDeploymentStrategy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeploymentStrategy = Effect.fn("AWSDeploymentStrategy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDeploymentStrategyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDeploymentStrategyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDeploymentStrategyResourceTypeSchema,
      {
        propsSchema: AWSDeploymentStrategyPropsSchema,
        requestSchema: AWSDeploymentStrategyRequestSchema,
        outputsSchema: AWSDeploymentStrategyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDeploymentStrategyResource =
      createAWSDeploymentStrategyDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
