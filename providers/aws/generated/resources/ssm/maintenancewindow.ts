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
  Value: Schema.String.annotate({ description: "The value of the tag." }),
  Key: Schema.String.annotate({ description: "The name of the tag." }),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  StartDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become active. StartDate allows you to delay activation of the maintenance window until the specified future date.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the maintenance window.",
    }),
  ),
  AllowUnassociatedTargets: Schema.Boolean.annotate({
    description:
      "Enables a maintenance window task to run on managed instances, even if you have not registered those instances as targets. If enabled, then you must specify the unregistered instances (by instance ID) when you register a task with the maintenance window.",
  }),
  Cutoff: Schema.Number.annotate({
    description:
      "The number of hours before the end of the maintenance window that AWS Systems Manager stops scheduling new tasks for execution.",
  }).check(Schema.isInt()),
  Schedule: Schema.String.annotate({
    description:
      "The schedule of the maintenance window in the form of a cron or rate expression.",
  }),
  Duration: Schema.Number.annotate({
    description: "The duration of the maintenance window in hours.",
  }).check(Schema.isInt()),
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of days to wait to run a maintenance window after the scheduled cron expression date and time.",
    }).check(Schema.isInt()),
  ),
  EndDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time, in ISO-8601 Extended format, for when the maintenance window is scheduled to become inactive.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "Optional metadata that you assign to a resource in the form of an arbitrary set of tags (key-value pairs). Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a maintenance window to identify the type of tasks it will run, the types of targets, and the environment it will run in.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "The name of the maintenance window.",
  }),
  ScheduleTimezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time zone that the scheduled maintenance window executions are based on, in Internet Assigned Numbers Authority (IANA) format.",
    }),
  ),
});

export type AWSMaintenanceWindowProps =
  typeof AWSMaintenanceWindowPropsSchema.Type;

export const AWSMaintenanceWindowResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssm",
    resource: "maintenancewindow",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/WindowId"],
  });

export const AWSMaintenanceWindowPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMaintenanceWindowResourceSchema,
);

export type AWSMaintenanceWindowOutputs =
  typeof AWSMaintenanceWindowOutputsSchema.Type;

export const AWSMaintenanceWindowOutputsSchema = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the maintenance window.",
    }),
  ),
});

export type AWSMaintenanceWindowRequest =
  typeof AWSMaintenanceWindowRequestSchema.Type;

export const AWSMaintenanceWindowRequestSchema = ResourceInputProperties;

/**
 * The AWSMaintenanceWindowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMaintenanceWindowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssm"),
  resource: Schema.tag("maintenancewindow"),
});

/**
 * The AWSMaintenanceWindowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMaintenanceWindowResource<
  Props = AWSMaintenanceWindowProps,
> extends ResourceDeclaration<
  typeof AWSMaintenanceWindowResourceTypeSchema.Type,
  Props
> {
  /**
   * The WindowId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WindowId() {
    return this.readOutput(
      "WindowId",
      Schema.requiredKey(AWSMaintenanceWindowOutputsSchema.fields.WindowId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMaintenanceWindowOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMaintenanceWindowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMaintenanceWindowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMaintenanceWindowDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMaintenanceWindowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMaintenanceWindowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMaintenanceWindowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMaintenanceWindowResource(fields);
}

/**
 * The AWSMaintenanceWindow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMaintenanceWindow = Effect.fn("AWSMaintenanceWindow")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMaintenanceWindowProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMaintenanceWindowPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMaintenanceWindowResourceTypeSchema,
      {
        propsSchema: AWSMaintenanceWindowPropsSchema,
        requestSchema: AWSMaintenanceWindowRequestSchema,
        outputsSchema: AWSMaintenanceWindowOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMaintenanceWindowResource =
      createAWSMaintenanceWindowDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
