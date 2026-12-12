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

export const AWSMaintenanceWindowResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("maintenancewindow"),
});

/**
 * The AWSMaintenanceWindowResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSMaintenanceWindowResource<
  Props = AWSMaintenanceWindowProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ssm";
  readonly resource: "maintenancewindow";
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
        service: "ssm",
        resource: "maintenancewindow",
      },
    });
  }
  /**
   * The WindowId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get WindowId(): Required<AWSMaintenanceWindowOutputs>["WindowId"] {
    const value: Required<AWSMaintenanceWindowOutputs>["WindowId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "WindowId",
        Schema.requiredKey(AWSMaintenanceWindowOutputsSchema.fields.WindowId),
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
  output<Name extends keyof typeof AWSMaintenanceWindowOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSMaintenanceWindowOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSMaintenanceWindowDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSMaintenanceWindowDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMaintenanceWindowResource<Props> {
  const resource: AWSMaintenanceWindowResource<Props> =
    new AWSMaintenanceWindowResource<Props>(key, props, binding);
  return resource;
}

export const AWSMaintenanceWindow = Effect.fn("AWSMaintenanceWindow")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSMaintenanceWindowProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSMaintenanceWindowPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSMaintenanceWindowResourceTypeSchema, {
      propsSchema: AWSMaintenanceWindowPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSMaintenanceWindowRequestSchema,
      outputsSchema: AWSMaintenanceWindowOutputsSchema,
      props,
    });
    const resource: AWSMaintenanceWindowResource =
      createAWSMaintenanceWindowDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
