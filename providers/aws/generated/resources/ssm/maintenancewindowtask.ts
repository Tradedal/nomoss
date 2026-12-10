// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface Target {
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Key: string;
}
const Target = Schema.Struct({
  Values: Schema.Array(Schema.String),
  Key: Schema.String,
}).annotate({ identifier: "Target" });
type ResourceInputItems = globalThis.ReadonlyArray<Target>;
const ResourceInputItems = Schema.Array(Target).annotate({
  description: "The targets (either instances or window target ids).",
});
interface MaintenanceWindowStepFunctionsParameters {
  readonly Input?: string;
  readonly Name?: string;
}
const MaintenanceWindowStepFunctionsParameters = Schema.Struct({
  Input: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceWindowStepFunctionsParameters" });
interface CloudWatchOutputConfig {
  readonly CloudWatchOutputEnabled?: boolean;
  readonly CloudWatchLogGroupName?: string;
}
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
interface NotificationConfig {
  readonly NotificationEvents?: globalThis.ReadonlyArray<string>;
  readonly NotificationArn: string;
  readonly NotificationType?: string;
}
const NotificationConfig = Schema.Struct({
  NotificationEvents: Schema.optionalKey(Schema.Array(Schema.String)),
  NotificationArn: Schema.String,
  NotificationType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NotificationConfig" });
interface MaintenanceWindowRunCommandParameters {
  readonly TimeoutSeconds?: number;
  readonly Comment?: string;
  readonly OutputS3KeyPrefix?: string;
  readonly Parameters?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly DocumentHashType?: string;
  readonly ServiceRoleArn?: string;
  readonly NotificationConfig?: NotificationConfig;
  readonly DocumentVersion?: string;
  readonly OutputS3BucketName?: string;
  readonly DocumentHash?: string;
}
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
interface MaintenanceWindowLambdaParameters {
  readonly Qualifier?: string;
  readonly Payload?: string;
  readonly ClientContext?: string;
}
const MaintenanceWindowLambdaParameters = Schema.Struct({
  Qualifier: Schema.optionalKey(Schema.String),
  Payload: Schema.optionalKey(Schema.String),
  ClientContext: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceWindowLambdaParameters" });
interface MaintenanceWindowAutomationParameters {
  readonly Parameters?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly DocumentVersion?: string;
}
const MaintenanceWindowAutomationParameters = Schema.Struct({
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  DocumentVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceWindowAutomationParameters" });
interface TaskInvocationParameters {
  readonly MaintenanceWindowStepFunctionsParameters?: MaintenanceWindowStepFunctionsParameters;
  readonly MaintenanceWindowRunCommandParameters?: MaintenanceWindowRunCommandParameters;
  readonly MaintenanceWindowLambdaParameters?: MaintenanceWindowLambdaParameters;
  readonly MaintenanceWindowAutomationParameters?: MaintenanceWindowAutomationParameters;
}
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
interface LoggingInfo {
  readonly Region: string;
  readonly S3Prefix?: string;
  readonly S3Bucket: string;
}
const LoggingInfo = Schema.Struct({
  Region: Schema.String,
  S3Prefix: Schema.optionalKey(Schema.String),
  S3Bucket: Schema.String,
}).annotate({ identifier: "LoggingInfo" });
interface MaintenanceWindowRunCommandParameters_1 {
  readonly TimeoutSeconds?: number;
  readonly Comment?: string;
  readonly OutputS3KeyPrefix?: string;
  readonly Parameters?: {
    readonly [x: string]: Schema.Json;
  };
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly DocumentHashType?: string;
  readonly ServiceRoleArn?: string;
  readonly NotificationConfig?: NotificationConfig;
  readonly DocumentVersion?: string;
  readonly OutputS3BucketName?: string;
  readonly DocumentHash?: string;
}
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
interface MaintenanceWindowAutomationParameters_1 {
  readonly Parameters?: {
    readonly [x: string]: Schema.Json;
  };
  readonly DocumentVersion?: string;
}
const MaintenanceWindowAutomationParameters_1 = Schema.Struct({
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceWindowAutomationParameters_1" });
interface TaskInvocationParameters_1 {
  readonly MaintenanceWindowStepFunctionsParameters?: MaintenanceWindowStepFunctionsParameters;
  readonly MaintenanceWindowRunCommandParameters?: MaintenanceWindowRunCommandParameters_1;
  readonly MaintenanceWindowLambdaParameters?: MaintenanceWindowLambdaParameters;
  readonly MaintenanceWindowAutomationParameters?: MaintenanceWindowAutomationParameters_1;
}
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
export interface AWSMaintenanceWindowTaskProps {
  readonly MaxErrors?: string;
  readonly Description?: string;
  readonly ServiceRoleArn?: string;
  readonly Priority: number;
  readonly MaxConcurrency?: string;
  readonly Targets?: ResourceInputItems;
  readonly Name?: string;
  readonly TaskArn: string;
  readonly TaskInvocationParameters?: TaskInvocationParameters;
  readonly WindowId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ssm";
        readonly resource: "maintenancewindow";
      }>
    | string;
  readonly TaskParameters?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly TaskType: string;
  readonly CutoffBehavior?: string;
  readonly LoggingInfo?: LoggingInfo;
}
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
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
export interface AWSMaintenanceWindowTaskOutputs {
  readonly WindowTaskId?: string;
  readonly WindowId: string;
}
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
export interface AWSMaintenanceWindowTaskRequest {
  readonly MaxErrors?: string;
  readonly Description?: string;
  readonly ServiceRoleArn?: string;
  readonly Priority: number;
  readonly MaxConcurrency?: string;
  readonly Targets?: ResourceInputItems;
  readonly Name?: string;
  readonly TaskArn: string;
  readonly TaskInvocationParameters?: TaskInvocationParameters_1;
  readonly WindowId: string;
  readonly TaskParameters?: {
    readonly [x: string]: Schema.Json;
  };
  readonly TaskType: string;
  readonly CutoffBehavior?: string;
  readonly LoggingInfo?: LoggingInfo;
}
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
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
/**
 * The AWSMaintenanceWindowTaskRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSMaintenanceWindowTaskRelationshipIssues = [];
export const AWSMaintenanceWindowTaskResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("maintenancewindowtask"),
});
/**
 * The AWSMaintenanceWindowTaskResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSMaintenanceWindowTask resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSMaintenanceWindowTask = Effect.fn("AWSMaintenanceWindowTask")(
  function* (input: {
    logicalId: string;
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
