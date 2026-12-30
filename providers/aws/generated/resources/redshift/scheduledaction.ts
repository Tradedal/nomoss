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

const Timestamp = Schema.String.annotate({ identifier: "timestamp" });

const ResizeClusterMessage = Schema.Struct({
  NodeType: Schema.optionalKey(Schema.String),
  NumberOfNodes: Schema.optionalKey(Schema.Int),
  ClusterType: Schema.optionalKey(Schema.String),
  Classic: Schema.optionalKey(Schema.Boolean),
  ClusterIdentifier: Schema.String,
}).annotate({
  description:
    "Describes a resize cluster operation. For example, a scheduled action to run the `ResizeCluster` API operation.",
  identifier: "ResizeClusterMessage",
});

const PauseClusterMessage = Schema.Struct({
  ClusterIdentifier: Schema.String,
}).annotate({
  description:
    "Describes a pause cluster operation. For example, a scheduled action to run the `PauseCluster` API operation.",
  identifier: "PauseClusterMessage",
});

const ResumeClusterMessage = Schema.Struct({
  ClusterIdentifier: Schema.String,
}).annotate({
  description:
    "Describes a resume cluster operation. For example, a scheduled action to run the `ResumeCluster` API operation.",
  identifier: "ResumeClusterMessage",
});

const ScheduledActionType = Schema.Union(
  [
    Schema.Struct({ ResizeCluster: Schema.optionalKey(ResizeClusterMessage) }),
    Schema.Struct({ PauseCluster: Schema.optionalKey(PauseClusterMessage) }),
    Schema.Struct({ ResumeCluster: Schema.optionalKey(ResumeClusterMessage) }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ScheduledActionType" });

const ResourceInputProperties = Schema.Struct({
  ScheduledActionDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the scheduled action.",
    }),
  ),
  ScheduledActionName: Schema.String.annotate({
    description:
      "The name of the scheduled action. The name must be unique within an account.",
  }),
  EndTime: Schema.optionalKey(Timestamp),
  Schedule: Schema.optionalKey(
    Schema.String.annotate({
      description: "The schedule in `at( )` or `cron( )` format.",
    }),
  ),
  IamRole: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IAM role to assume to run the target action.",
    }),
  ),
  StartTime: Schema.optionalKey(Timestamp),
  Enable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, the schedule is enabled. If false, the scheduled action does not trigger.",
    }),
  ),
  TargetAction: Schema.optionalKey(ScheduledActionType),
});

export type AWSScheduledActionProps = typeof AWSScheduledActionPropsSchema.Type;

export const AWSScheduledActionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "redshift",
    resource: "scheduledaction",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ScheduledActionName"]],
    },
    primaryIdentifier: ["/properties/ScheduledActionName"],
  });

export const AWSScheduledActionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSScheduledActionResourceSchema,
);

export type AWSScheduledActionOutputs =
  typeof AWSScheduledActionOutputsSchema.Type;

export const AWSScheduledActionOutputsSchema = Schema.Struct({
  State: Schema.optionalKey(
    Schema.Literals(["ACTIVE", "DISABLED"]).annotate({
      description: "The state of the scheduled action.",
    }),
  ),
  NextInvocations: Schema.optionalKey(
    Schema.Array(Timestamp).annotate({
      description: "List of times when the scheduled action will run.",
    }),
  ),
  ScheduledActionName: Schema.String.annotate({
    description:
      "The name of the scheduled action. The name must be unique within an account.",
  }),
});

export type AWSScheduledActionRequest =
  typeof AWSScheduledActionRequestSchema.Type;

export const AWSScheduledActionRequestSchema = ResourceInputProperties;

/**
 * The AWSScheduledActionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSScheduledActionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("redshift"),
  resource: Schema.tag("scheduledaction"),
});

/**
 * The AWSScheduledActionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSScheduledActionResource<
  Props = AWSScheduledActionProps,
> extends ResourceDeclaration<
  typeof AWSScheduledActionResourceTypeSchema.Type,
  Props
> {
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSScheduledActionOutputsSchema.fields.State),
    );
  }
  /**
   * The NextInvocations getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NextInvocations() {
    return this.readOutput(
      "NextInvocations",
      Schema.requiredKey(
        AWSScheduledActionOutputsSchema.fields.NextInvocations,
      ),
    );
  }
  /**
   * The ScheduledActionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScheduledActionName() {
    return this.readOutput(
      "ScheduledActionName",
      AWSScheduledActionOutputsSchema.fields.ScheduledActionName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSScheduledActionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSScheduledActionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSScheduledActionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSScheduledActionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSScheduledActionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScheduledActionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSScheduledActionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSScheduledActionResource(fields);
}

/**
 * The AWSScheduledAction function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSScheduledAction = Effect.fn("AWSScheduledAction")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSScheduledActionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSScheduledActionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSScheduledActionResourceTypeSchema,
      {
        propsSchema: AWSScheduledActionPropsSchema,
        requestSchema: AWSScheduledActionRequestSchema,
        outputsSchema: AWSScheduledActionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSScheduledActionResource =
      createAWSScheduledActionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
