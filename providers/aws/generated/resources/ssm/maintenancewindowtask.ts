// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Target = Schema.Struct({
  Values: Schema.Array(Schema.String),
  Key: Schema.String,
}).annotate({ identifier: "Target" });

const ResourceInputItems = Schema.Array(Target).annotate({
  description: "The targets (either instances or window target ids).",
});

const MaintenanceWindowStepFunctionsParameters = Schema.Struct({
  Input: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceWindowStepFunctionsParameters" });

const CloudWatchOutputConfig = Schema.Struct({
  CloudWatchOutputEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables Systems Manager to send command output to CloudWatch Logs.",
    }),
  ),
  CloudWatchLogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the CloudWatch log group where you want to send command output.",
    }),
  ),
}).annotate({ identifier: "CloudWatchOutputConfig" });

const NotificationConfig = Schema.Struct({
  NotificationEvents: Schema.optionalKey(Schema.Array(Schema.String)),
  NotificationArn: Schema.String,
  NotificationType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NotificationConfig" });

const MaintenanceWindowRunCommandParameters = Schema.Struct({
  TimeoutSeconds: Schema.optionalKey(Schema.Int),
  Comment: Schema.optionalKey(Schema.String),
  OutputS3KeyPrefix: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
  DocumentHashType: Schema.optionalKey(Schema.String),
  ServiceRoleArn: Schema.optionalKey(Schema.String),
  NotificationConfig: Schema.optionalKey(NotificationConfig),
  DocumentVersion: Schema.optionalKey(Schema.String),
  OutputS3BucketName: Schema.optionalKey(Schema.String),
  DocumentHash: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceWindowRunCommandParameters" });

const MaintenanceWindowLambdaParameters = Schema.Struct({
  Qualifier: Schema.optionalKey(Schema.String),
  Payload: Schema.optionalKey(Schema.String),
  ClientContext: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceWindowLambdaParameters" });

const MaintenanceWindowAutomationParameters = Schema.Struct({
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  DocumentVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceWindowAutomationParameters" });

const TaskInvocationParameters = Schema.Struct({
  MaintenanceWindowStepFunctionsParameters: Schema.optionalKey(
    MaintenanceWindowStepFunctionsParameters,
  ),
  MaintenanceWindowRunCommandParameters: Schema.optionalKey(
    MaintenanceWindowRunCommandParameters,
  ),
  MaintenanceWindowLambdaParameters: Schema.optionalKey(
    MaintenanceWindowLambdaParameters,
  ),
  MaintenanceWindowAutomationParameters: Schema.optionalKey(
    MaintenanceWindowAutomationParameters,
  ),
}).annotate({ identifier: "TaskInvocationParameters" });

const LoggingInfo = Schema.Struct({
  Region: Schema.String,
  S3Prefix: Schema.optionalKey(Schema.String),
  S3Bucket: Schema.String,
}).annotate({ identifier: "LoggingInfo" });

const MaintenanceWindowRunCommandParameters_1 = Schema.Struct({
  TimeoutSeconds: Schema.optionalKey(Schema.Int),
  Comment: Schema.optionalKey(Schema.String),
  OutputS3KeyPrefix: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
  DocumentHashType: Schema.optionalKey(Schema.String),
  ServiceRoleArn: Schema.optionalKey(Schema.String),
  NotificationConfig: Schema.optionalKey(NotificationConfig),
  DocumentVersion: Schema.optionalKey(Schema.String),
  OutputS3BucketName: Schema.optionalKey(Schema.String),
  DocumentHash: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceWindowRunCommandParameters_1" });

const MaintenanceWindowAutomationParameters_1 = Schema.Struct({
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceWindowAutomationParameters_1" });

const TaskInvocationParameters_1 = Schema.Struct({
  MaintenanceWindowStepFunctionsParameters: Schema.optionalKey(
    MaintenanceWindowStepFunctionsParameters,
  ),
  MaintenanceWindowRunCommandParameters: Schema.optionalKey(
    MaintenanceWindowRunCommandParameters_1,
  ),
  MaintenanceWindowLambdaParameters: Schema.optionalKey(
    MaintenanceWindowLambdaParameters,
  ),
  MaintenanceWindowAutomationParameters: Schema.optionalKey(
    MaintenanceWindowAutomationParameters_1,
  ),
}).annotate({ identifier: "TaskInvocationParameters_1" });

export type AWSMaintenanceWindowTaskProps =
  typeof AWSMaintenanceWindowTaskPropsSchema.Type;

export const AWSMaintenanceWindowTaskResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssm",
    resource: "maintenancewindowtask",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["WindowId"], ["TaskType"]],
    },
    primaryIdentifier: ["/properties/WindowId", "/properties/WindowTaskId"],
  });

export const AWSMaintenanceWindowTaskPropsSchema = annotateResourceSchema(
  Schema.Struct({
    MaxErrors: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The maximum number of errors allowed before this task stops being scheduled.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "A description of the task." }),
    ),
    ServiceRoleArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the IAM service role for AWS Systems Manager to assume when running a maintenance window task.",
      }),
    ),
    Priority: Schema.Number.annotate({
      description:
        "The priority of the task in the maintenance window. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.",
    }).check(Schema.isInt()),
    MaxConcurrency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The maximum number of targets this task can be run for, in parallel.",
      }),
    ),
    Targets: Schema.optionalKey(ResourceInputItems),
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "The task name." }),
    ),
    TaskArn: Schema.String.annotate({
      description: "The resource that the task uses during execution.",
    }),
    TaskInvocationParameters: Schema.optionalKey(TaskInvocationParameters),
    WindowId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ssm"),
            resource: Schema.Literal("maintenancewindow"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["WindowId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the maintenance window where the task is registered.",
      }),
    ]),
    TaskParameters: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description: "The parameters to pass to the task when it runs.",
      }),
    ),
    TaskType: Schema.String.annotate({ description: "The type of task." }),
    CutoffBehavior: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The specification for whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached.",
      }),
    ),
    LoggingInfo: Schema.optionalKey(LoggingInfo),
  }),
  AWSMaintenanceWindowTaskResourceSchema,
);

export type AWSMaintenanceWindowTaskOutputs =
  typeof AWSMaintenanceWindowTaskOutputsSchema.Type;

export const AWSMaintenanceWindowTaskOutputsSchema = Schema.Struct({
  WindowTaskId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier of the maintenance window task.",
    }),
  ),
  WindowId: Schema.String.annotate({
    description:
      "The ID of the maintenance window where the task is registered.",
  }),
});

export type AWSMaintenanceWindowTaskRequest =
  typeof AWSMaintenanceWindowTaskRequestSchema.Type;

export const AWSMaintenanceWindowTaskRequestSchema = Schema.Struct({
  MaxErrors: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The maximum number of errors allowed before this task stops being scheduled.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the task." }),
  ),
  ServiceRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM service role for AWS Systems Manager to assume when running a maintenance window task.",
    }),
  ),
  Priority: Schema.Number.annotate({
    description:
      "The priority of the task in the maintenance window. The lower the number, the higher the priority. Tasks that have the same priority are scheduled in parallel.",
  }).check(Schema.isInt()),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The maximum number of targets this task can be run for, in parallel.",
    }),
  ),
  Targets: Schema.optionalKey(ResourceInputItems),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The task name." }),
  ),
  TaskArn: Schema.String.annotate({
    description: "The resource that the task uses during execution.",
  }),
  TaskInvocationParameters: Schema.optionalKey(TaskInvocationParameters_1),
  WindowId: Schema.String.annotate({
    description:
      "The ID of the maintenance window where the task is registered.",
  }),
  TaskParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description: "The parameters to pass to the task when it runs.",
    }),
  ),
  TaskType: Schema.String.annotate({ description: "The type of task." }),
  CutoffBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The specification for whether tasks should continue to run after the cutoff time specified in the maintenance windows is reached.",
    }),
  ),
  LoggingInfo: Schema.optionalKey(LoggingInfo),
});

export const AWSMaintenanceWindowTaskResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("maintenancewindowtask"),
});

/**
 * The AWSMaintenanceWindowTaskResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSMaintenanceWindowTaskResource<
  Props = AWSMaintenanceWindowTaskProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ssm";
  readonly resource: "maintenancewindowtask";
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
        resource: "maintenancewindowtask",
      },
    });
  }
  /**
   * The WindowTaskId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get WindowTaskId(): Required<AWSMaintenanceWindowTaskOutputs>["WindowTaskId"] {
    const value: Required<AWSMaintenanceWindowTaskOutputs>["WindowTaskId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "WindowTaskId",
        Schema.requiredKey(
          AWSMaintenanceWindowTaskOutputsSchema.fields.WindowTaskId,
        ),
      );
    return value;
  }
  /**
   * The WindowId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get WindowId(): Required<AWSMaintenanceWindowTaskOutputs>["WindowId"] {
    const value: Required<AWSMaintenanceWindowTaskOutputs>["WindowId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "WindowId",
        AWSMaintenanceWindowTaskOutputsSchema.fields.WindowId,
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
  output<
    Name extends keyof typeof AWSMaintenanceWindowTaskOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSMaintenanceWindowTaskOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSMaintenanceWindowTaskDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSMaintenanceWindowTaskDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMaintenanceWindowTaskResource<Props> {
  const resource: AWSMaintenanceWindowTaskResource<Props> =
    new AWSMaintenanceWindowTaskResource<Props>(key, props, binding);
  return resource;
}

export const AWSMaintenanceWindowTask = Effect.fn("AWSMaintenanceWindowTask")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSMaintenanceWindowTaskProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(
      AWSMaintenanceWindowTaskPropsSchema,
    )(input.props);
    yield* declaration.registerEntity(
      AWSMaintenanceWindowTaskResourceTypeSchema,
      {
        propsSchema: AWSMaintenanceWindowTaskPropsSchema,
        retainOnDelete: input.retainOnDelete,
        requestSchema: AWSMaintenanceWindowTaskRequestSchema,
        outputsSchema: AWSMaintenanceWindowTaskOutputsSchema,
        props,
      },
    );
    const resource: AWSMaintenanceWindowTaskResource =
      createAWSMaintenanceWindowTaskDeclaration(
        key,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
