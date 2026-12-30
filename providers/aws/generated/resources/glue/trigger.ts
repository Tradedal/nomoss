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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const NotificationProperty = Schema.Struct({
  NotifyDelayAfter: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "After a job run starts, the number of minutes to wait before sending a job run delay notification",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Specifies configuration properties of a job run notification.",
  identifier: "NotificationProperty",
});

const Action = Schema.Struct({
  NotificationProperty: Schema.optionalKey(NotificationProperty),
  CrawlerName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("glue"),
            resource: Schema.Literal("crawler"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of the crawler to be used with this action.",
      }),
    ]),
  ),
  Timeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The JobRun timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters TIMEOUT status. The default is 2,880 minutes (48 hours). This overrides the timeout value set in the parent job.",
    }).check(Schema.isInt()),
  ),
  JobName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("glue"),
            resource: Schema.Literal("job"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of a job to be executed.",
      }),
    ]),
  ),
  Arguments: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "The job arguments used when this trigger fires. For this job run, they replace the default arguments set in the job definition itself.",
    }),
  ),
  SecurityConfiguration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the SecurityConfiguration structure to be used with this action.",
    }),
  ),
}).annotate({
  description: "The actions initiated by this trigger.",
  identifier: "Action",
});

const EventBatchingCondition = Schema.Struct({
  BatchSize: Schema.Number.annotate({
    description:
      "Number of events that must be received from Amazon EventBridge before EventBridge event trigger fires.",
  }).check(Schema.isInt()),
  BatchWindow: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Window of time in seconds after which EventBridge event trigger fires. Window starts when first event is received.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.",
  identifier: "EventBatchingCondition",
});

const Condition = Schema.Struct({
  JobName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("glue"),
            resource: Schema.Literal("job"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the job whose JobRuns this condition applies to, and on which this trigger waits.",
      }),
    ]),
  ),
  CrawlerName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("glue"),
            resource: Schema.Literal("crawler"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of the crawler to which this condition applies.",
      }),
    ]),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The condition state. Currently, the values supported are SUCCEEDED, STOPPED, TIMEOUT, and FAILED.",
    }),
  ),
  CrawlState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the crawler to which this condition applies.",
    }),
  ),
  LogicalOperator: Schema.optionalKey(
    Schema.String.annotate({ description: "A logical operator." }),
  ),
}).annotate({
  description: "Defines a condition under which a trigger fires.",
  identifier: "Condition",
});

const Predicate = Schema.Struct({
  Logical: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional field if only one condition is listed. If multiple conditions are listed, then this field is required.",
    }),
  ),
  Conditions: Schema.optionalKey(
    Schema.Array(Condition).annotate({
      description:
        "A list of the conditions that determine when the trigger will fire.",
    }),
  ),
}).annotate({
  description:
    "The predicate of this trigger, which defines when it will fire.",
  identifier: "Predicate",
});

const Action_1 = Schema.Struct({
  NotificationProperty: Schema.optionalKey(NotificationProperty),
  CrawlerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the crawler to be used with this action.",
    }),
  ),
  Timeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The JobRun timeout in minutes. This is the maximum time that a job run can consume resources before it is terminated and enters TIMEOUT status. The default is 2,880 minutes (48 hours). This overrides the timeout value set in the parent job.",
    }).check(Schema.isInt()),
  ),
  JobName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of a job to be executed.",
    }),
  ),
  Arguments: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The job arguments used when this trigger fires. For this job run, they replace the default arguments set in the job definition itself.",
    }),
  ),
  SecurityConfiguration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the SecurityConfiguration structure to be used with this action.",
    }),
  ),
}).annotate({
  description: "The actions initiated by this trigger.",
  identifier: "Action_1",
});

const Condition_1 = Schema.Struct({
  JobName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the job whose JobRuns this condition applies to, and on which this trigger waits.",
    }),
  ),
  CrawlerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the crawler to which this condition applies.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The condition state. Currently, the values supported are SUCCEEDED, STOPPED, TIMEOUT, and FAILED.",
    }),
  ),
  CrawlState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the crawler to which this condition applies.",
    }),
  ),
  LogicalOperator: Schema.optionalKey(
    Schema.String.annotate({ description: "A logical operator." }),
  ),
}).annotate({
  description: "Defines a condition under which a trigger fires.",
  identifier: "Condition_1",
});

const Predicate_1 = Schema.Struct({
  Logical: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional field if only one condition is listed. If multiple conditions are listed, then this field is required.",
    }),
  ),
  Conditions: Schema.optionalKey(
    Schema.Array(Condition_1).annotate({
      description:
        "A list of the conditions that determine when the trigger will fire.",
    }),
  ),
}).annotate({
  description:
    "The predicate of this trigger, which defines when it will fire.",
  identifier: "Predicate_1",
});

export type AWSTriggerProps = typeof AWSTriggerPropsSchema.Type;

export const AWSTriggerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "trigger",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["WorkflowName"], ["Type"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSTriggerPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Type: Schema.String.annotate({
      description: "The type of trigger that this is.",
    }),
    StartOnCreation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to true to start SCHEDULED and CONDITIONAL triggers when created. True is not supported for ON_DEMAND triggers.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "A description of this trigger." }),
    ),
    Actions: Schema.Array(Action).annotate({
      description: "The actions initiated by this trigger.",
    }),
    EventBatchingCondition: Schema.optionalKey(EventBatchingCondition),
    WorkflowName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the workflow associated with the trigger.",
      }),
    ),
    Schedule: Schema.optionalKey(
      Schema.String.annotate({
        description: "A cron expression used to specify the schedule.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description: "The tags to use with this trigger.",
      }),
    ),
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the trigger." }),
    ),
    Predicate: Schema.optionalKey(Predicate),
  }),
  AWSTriggerResourceSchema,
);

export type AWSTriggerOutputs = typeof AWSTriggerOutputsSchema.Type;

export const AWSTriggerOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the trigger." }),
  ),
});

export type AWSTriggerRequest = typeof AWSTriggerRequestSchema.Type;

export const AWSTriggerRequestSchema = Schema.Struct({
  Type: Schema.String.annotate({
    description: "The type of trigger that this is.",
  }),
  StartOnCreation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to true to start SCHEDULED and CONDITIONAL triggers when created. True is not supported for ON_DEMAND triggers.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of this trigger." }),
  ),
  Actions: Schema.Array(Action_1).annotate({
    description: "The actions initiated by this trigger.",
  }),
  EventBatchingCondition: Schema.optionalKey(EventBatchingCondition),
  WorkflowName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the workflow associated with the trigger.",
    }),
  ),
  Schedule: Schema.optionalKey(
    Schema.String.annotate({
      description: "A cron expression used to specify the schedule.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "The tags to use with this trigger." }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the trigger." }),
  ),
  Predicate: Schema.optionalKey(Predicate_1),
});

/**
 * The AWSTriggerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTriggerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("trigger"),
});

/**
 * The AWSTriggerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTriggerResource<
  Props = AWSTriggerProps,
> extends ResourceDeclaration<typeof AWSTriggerResourceTypeSchema.Type, Props> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSTriggerOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTriggerOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTriggerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTriggerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTriggerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTriggerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTriggerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTriggerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTriggerResource(fields);
}

/**
 * The AWSTrigger function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrigger = Effect.fn("AWSTrigger")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTriggerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTriggerPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTriggerResourceTypeSchema,
    {
      propsSchema: AWSTriggerPropsSchema,
      requestSchema: AWSTriggerRequestSchema,
      outputsSchema: AWSTriggerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTriggerResource = createAWSTriggerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
