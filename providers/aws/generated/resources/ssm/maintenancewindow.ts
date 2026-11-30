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

interface Tag {
  readonly Value: string;
  readonly Key: string;
}

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The value of the tag." }),
  Key: Schema.String.annotate({ description: "The name of the tag." }),
}).annotate({ identifier: "Tag" });

export interface AWSMaintenanceWindowProps {
  readonly StartDate?: string;
  readonly Description?: string;
  readonly AllowUnassociatedTargets: boolean;
  readonly Cutoff: number;
  readonly Schedule: string;
  readonly Duration: number;
  readonly ScheduleOffset?: number;
  readonly EndDate?: string;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Name: string;
  readonly ScheduleTimezone?: string;
}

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
  Schema.Struct({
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
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    Schedule: Schema.String.annotate({
      description:
        "The schedule of the maintenance window in the form of a cron or rate expression.",
    }),
    Duration: Schema.Number.annotate({
      description: "The duration of the maintenance window in hours.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ScheduleOffset: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of days to wait to run a maintenance window after the scheduled cron expression date and time.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
  }),
  AWSMaintenanceWindowResourceSchema,
);

export interface AWSMaintenanceWindowOutputs {
  readonly WindowId?: string;
}

export const AWSMaintenanceWindowOutputsSchema = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the maintenance window.",
    }),
  ),
});

export interface AWSMaintenanceWindowRequest {
  readonly StartDate?: string;
  readonly Description?: string;
  readonly AllowUnassociatedTargets: boolean;
  readonly Cutoff: number;
  readonly Schedule: string;
  readonly Duration: number;
  readonly ScheduleOffset?: number;
  readonly EndDate?: string;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Name: string;
  readonly ScheduleTimezone?: string;
}

export const AWSMaintenanceWindowRequestSchema = Schema.Struct({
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
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  Schedule: Schema.String.annotate({
    description:
      "The schedule of the maintenance window in the form of a cron or rate expression.",
  }),
  Duration: Schema.Number.annotate({
    description: "The duration of the maintenance window in hours.",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of days to wait to run a maintenance window after the scheduled cron expression date and time.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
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

/**
 * The AWSMaintenanceWindowRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSMaintenanceWindowRelationshipIssues = [];

export const AWSMaintenanceWindowResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("maintenancewindow"),
});

/**
 * The AWSMaintenanceWindowResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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

/**
 * The AWSMaintenanceWindow resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSMaintenanceWindow = Effect.fn("AWSMaintenanceWindow")(
  function* (input: { logicalId: string; props: AWSMaintenanceWindowProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSMaintenanceWindowPropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSMaintenanceWindowResourceTypeSchema, {
      propsSchema: AWSMaintenanceWindowPropsSchema,
      requestSchema: AWSMaintenanceWindowRequestSchema,
      outputsSchema: AWSMaintenanceWindowOutputsSchema,
      props,
    });

    const resource: AWSMaintenanceWindowResource =
      createAWSMaintenanceWindowDeclaration(key, props, declaration.outputs);

    return resource;
  },
);
