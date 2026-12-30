// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ConnectionsList = Schema.Struct({
  Connections: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "A list of connections used by the job.",
    }),
  ),
}).annotate({ identifier: "ConnectionsList" });

const NotificationProperty = Schema.Struct({
  NotifyDelayAfter: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "It is the number of minutes to wait before sending a job run delay notification after a job run starts",
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "NotificationProperty" });

const ResourceInputAlternatives = Schema.Literals([
  "Standard",
  "G.1X",
  "G.2X",
  "G.025X",
  "G.4X",
  "G.8X",
  "Z.2X",
  "G.12X",
  "G.16X",
  "R.1X",
  "R.2X",
  "R.4X",
  "R.8X",
]).annotate({
  description:
    "TThe type of predefined worker that is allocated when a job runs.",
});

const JobCommand = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the job command" }),
  ),
  PythonVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Python version being used to execute a Python shell job.",
    }),
  ),
  Runtime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Runtime is used to specify the versions of Ray, Python and additional libraries available in your environment",
    }),
  ),
  ScriptLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the Amazon Simple Storage Service (Amazon S3) path to a script that executes a job",
    }),
  ),
}).annotate({ identifier: "JobCommand" });

const ExecutionProperty = Schema.Struct({
  MaxConcurrentRuns: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum number of concurrent runs allowed for the job.",
    }).check(Schema.isFinite()),
  ),
}).annotate({ identifier: "ExecutionProperty" });

export type AWSJobProps = typeof AWSJobPropsSchema.Type;

export const AWSJobResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "job",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSJobPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Connections: Schema.optionalKey(ConnectionsList),
    MaxRetries: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of times to retry this job after a JobRun fails",
      }).check(Schema.isFinite()),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "A description of the job." }),
    ),
    Timeout: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum time that a job run can consume resources before it is terminated and enters TIMEOUT status.",
      }).check(Schema.isInt()),
    ),
    AllocatedCapacity: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of capacity units that are allocated to this job.",
      }).check(Schema.isFinite()),
    ),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name you assign to the job definition",
      }),
    ),
    Role: Schema.String.annotate({
      description:
        "The name or Amazon Resource Name (ARN) of the IAM role associated with this job.",
    }),
    DefaultArguments: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The default arguments for this job, specified as name-value pairs.",
      }),
    ),
    NotificationProperty: Schema.optionalKey(NotificationProperty),
    WorkerType: Schema.optionalKey(ResourceInputAlternatives),
    ExecutionClass: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates whether the job is run with a standard or flexible execution class.",
      }),
    ),
    LogUri: Schema.optionalKey(
      Schema.String.annotate({
        description: "This field is reserved for future use.",
      }),
    ),
    Command: JobCommand,
    GlueVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Glue version determines the versions of Apache Spark and Python that AWS Glue supports.",
      }),
    ),
    ExecutionProperty: Schema.optionalKey(ExecutionProperty),
    SecurityConfiguration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the SecurityConfiguration structure to be used with this job.",
      }),
    ),
    NumberOfWorkers: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of workers of a defined workerType that are allocated when a job runs.",
      }).check(Schema.isInt()),
    ),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description: "The tags to use with this job.",
      }),
    ),
    MaxCapacity: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of AWS Glue data processing units (DPUs) that can be allocated when this job runs.",
      }).check(Schema.isFinite()),
    ),
    NonOverridableArguments: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "Non-overridable arguments for this job, specified as name-value pairs.",
      }),
    ),
    MaintenanceWindow: Schema.optionalKey(
      Schema.String.annotate({
        description: "Property description not available.",
      }),
    ),
    JobMode: Schema.optionalKey(
      Schema.String.annotate({
        description: "Property description not available.",
      }),
    ),
    JobRunQueuingEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Property description not available.",
      }),
    ),
  }),
  AWSJobResourceSchema,
);

export type AWSJobOutputs = typeof AWSJobOutputsSchema.Type;

export const AWSJobOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name you assign to the job definition",
    }),
  ),
});

export type AWSJobRequest = typeof AWSJobRequestSchema.Type;

export const AWSJobRequestSchema = Schema.Struct({
  Connections: Schema.optionalKey(ConnectionsList),
  MaxRetries: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of times to retry this job after a JobRun fails",
    }).check(Schema.isFinite()),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the job." }),
  ),
  Timeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum time that a job run can consume resources before it is terminated and enters TIMEOUT status.",
    }).check(Schema.isInt()),
  ),
  AllocatedCapacity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of capacity units that are allocated to this job.",
    }).check(Schema.isFinite()),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name you assign to the job definition",
    }),
  ),
  Role: Schema.String.annotate({
    description:
      "The name or Amazon Resource Name (ARN) of the IAM role associated with this job.",
  }),
  DefaultArguments: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The default arguments for this job, specified as name-value pairs.",
    }),
  ),
  NotificationProperty: Schema.optionalKey(NotificationProperty),
  WorkerType: Schema.optionalKey(ResourceInputAlternatives),
  ExecutionClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether the job is run with a standard or flexible execution class.",
    }),
  ),
  LogUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "This field is reserved for future use.",
    }),
  ),
  Command: JobCommand,
  GlueVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Glue version determines the versions of Apache Spark and Python that AWS Glue supports.",
    }),
  ),
  ExecutionProperty: Schema.optionalKey(ExecutionProperty),
  SecurityConfiguration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the SecurityConfiguration structure to be used with this job.",
    }),
  ),
  NumberOfWorkers: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of workers of a defined workerType that are allocated when a job runs.",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "The tags to use with this job." }),
  ),
  MaxCapacity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of AWS Glue data processing units (DPUs) that can be allocated when this job runs.",
    }).check(Schema.isFinite()),
  ),
  NonOverridableArguments: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "Non-overridable arguments for this job, specified as name-value pairs.",
    }),
  ),
  MaintenanceWindow: Schema.optionalKey(
    Schema.String.annotate({
      description: "Property description not available.",
    }),
  ),
  JobMode: Schema.optionalKey(
    Schema.String.annotate({
      description: "Property description not available.",
    }),
  ),
  JobRunQueuingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Property description not available.",
    }),
  ),
});

/**
 * The AWSJobRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSJobRelationshipIssues = [
  {
    propertyPath: ["Role"],
    sourceType: "AWS::IAM::Role",
    sourceProperties: [["RoleName"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSJobResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSJobResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("job"),
});

/**
 * The AWSJobResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSJobResource<Props = AWSJobProps> extends ResourceDeclaration<
  typeof AWSJobResourceTypeSchema.Type,
  Props
> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSJobOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSJobOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSJobOutputsSchema.fields, name);
  }
}

/**
 * The createAWSJobDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSJobDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSJobResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSJobResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSJobResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSJobResource(fields);
}

/**
 * The AWSJob function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSJob = Effect.fn("AWSJob")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSJobProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSJobPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSJobResourceTypeSchema, {
    propsSchema: AWSJobPropsSchema,
    requestSchema: AWSJobRequestSchema,
    outputsSchema: AWSJobOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSJobResource = createAWSJobDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
