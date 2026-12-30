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

const DaemonAlarmConfiguration = Schema.Struct({
  AlarmNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The CloudWatch alarm names to monitor during a daemon deployment.",
    }),
  ),
  Enable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Determines whether to use the CloudWatch alarm option in the daemon deployment process. The default value is ``false``.",
    }),
  ),
}).annotate({
  description:
    "The CloudWatch alarm configuration for a daemon. When enabled, CloudWatch alarms determine whether a daemon deployment has failed.",
  identifier: "DaemonAlarmConfiguration",
});

const DaemonDeploymentConfiguration = Schema.Struct({
  DrainPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of container instances to drain simultaneously during a daemon deployment. Valid values are between 0.0 and 100.0.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  BakeTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time (in minutes) to wait after a successful deployment step before proceeding. This allows time to monitor for issues before continuing. The default value is 0.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1440),
    ),
  ),
  Alarms: Schema.optionalKey(DaemonAlarmConfiguration),
}).annotate({
  description:
    "Optional deployment parameters that control how a daemon rolls out updates across container instances.",
  identifier: "DaemonDeploymentConfiguration",
});

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The optional part of a key-value pair that make up a tag. A ``value`` acts as a descriptor within a tag category (key).",
    }),
  ),
  Key: Schema.String.annotate({
    description:
      "One part of a key-value pair that make up a tag. A ``key`` is a general label that acts like a category for more specific tag values.",
  }),
}).annotate({
  description:
    "The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define them.\n The following basic restrictions apply to tags:\n  +  Maximum number of tags per resource - 50\n  +  For each resource, each tag key must be unique, and each tag key can have only one value.\n  +  Maximum key length - 128 Unicode characters in UTF-8\n  +  Maximum value length - 256 Unicode characters in UTF-8\n  +  If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.\n  +  Tag keys and values are case-sensitive.\n  +  Do not use ``aws:``, ``AWS:``, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for AWS use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ClusterArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the cluster that the daemon is running in.",
    }),
  ),
  DaemonTaskDefinitionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the daemon task definition used by this revision.",
    }),
  ),
  DaemonName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  EnableECSManagedTags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether Amazon ECS managed tags are turned on for the daemon tasks.",
    }),
  ),
  EnableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the execute command functionality is turned on for the daemon tasks.",
    }),
  ),
  PropagateTags: Schema.optionalKey(
    Schema.Literals(["DAEMON", "NONE"]).annotate({
      description:
        "Specifies whether tags are propagated from the daemon to the daemon tasks.",
    }),
  ),
  CapacityProviderArns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The Amazon Resource Names (ARNs) of the capacity providers associated with the daemon.",
      })
      .check(Schema.isMinLength(1)),
  ),
  DeploymentConfiguration: Schema.optionalKey(DaemonDeploymentConfiguration),
  Tags: Schema.optionalKey(Schema.Array(Tag).annotate({ description: "" })),
});

const DaemonStatus = Schema.Literals(["ACTIVE", "DELETE_IN_PROGRESS"]).annotate(
  { identifier: "DaemonStatus" },
);

export type AWSDaemonProps = typeof AWSDaemonPropsSchema.Type;

export const AWSDaemonResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ecs",
  resource: "daemon",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DaemonName"], ["ClusterArn"]],
  },
  primaryIdentifier: ["/properties/DaemonArn"],
});

export const AWSDaemonPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDaemonResourceSchema,
);

export type AWSDaemonOutputs = typeof AWSDaemonOutputsSchema.Type;

export const AWSDaemonOutputsSchema = Schema.Struct({
  DaemonArn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DeploymentArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "", format: "date-time" }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "", format: "date-time" }),
  ),
  DaemonStatus: Schema.optionalKey(DaemonStatus),
});

export type AWSDaemonRequest = typeof AWSDaemonRequestSchema.Type;

export const AWSDaemonRequestSchema = ResourceInputProperties;

/**
 * The AWSDaemonResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDaemonResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecs"),
  resource: Schema.tag("daemon"),
});

/**
 * The AWSDaemonResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDaemonResource<
  Props = AWSDaemonProps,
> extends ResourceDeclaration<typeof AWSDaemonResourceTypeSchema.Type, Props> {
  /**
   * The DaemonArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DaemonArn() {
    return this.readOutput(
      "DaemonArn",
      Schema.requiredKey(AWSDaemonOutputsSchema.fields.DaemonArn),
    );
  }
  /**
   * The DeploymentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeploymentArn() {
    return this.readOutput(
      "DeploymentArn",
      Schema.requiredKey(AWSDaemonOutputsSchema.fields.DeploymentArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDaemonOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSDaemonOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The DaemonStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DaemonStatus() {
    return this.readOutput(
      "DaemonStatus",
      Schema.requiredKey(AWSDaemonOutputsSchema.fields.DaemonStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDaemonOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDaemonOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDaemonDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDaemonDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSDaemonResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDaemonResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDaemonResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDaemonResource(fields);
}

/**
 * The AWSDaemon function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDaemon = Effect.fn("AWSDaemon")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDaemonProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDaemonPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDaemonResourceTypeSchema,
    {
      propsSchema: AWSDaemonPropsSchema,
      requestSchema: AWSDaemonRequestSchema,
      outputsSchema: AWSDaemonOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDaemonResource = createAWSDaemonDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
