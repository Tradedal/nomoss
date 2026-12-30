// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws([-\\w]*):iam::([0-9]{12}):[\\S]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([-\\w]*):[a-z-]+:(([a-z]+-)+[0-9]+)?:([0-9]{12}):[^.]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([-\\w]*):codeguru-profiler:(([a-z]+-)+[0-9]+):([0-9]{12}):profilingGroup\\/[^.]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[\\w-]+$", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "Default",
  "AWSLambda",
]).annotate({ description: "The compute platform of the profiling group." });

const IamArn = Schema.String.check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws([-\\w]*):iam::([0-9]{12}):[\\S]+$",
    identifier: "IamArn",
  }),
);

const ChannelId = Schema.String.annotate({
  description:
    "Unique identifier for each Channel in the notification configuration of a Profiling Group",
}).check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp [a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}",
    identifier: "ChannelId",
  }),
);

const ChannelUri = Schema.String.annotate({
  description:
    "Unique arn of the resource to be used for notifications. We support a valid SNS topic arn as a channel uri.",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws([-\\w]*):[a-z-]+:(([a-z]+-)+[0-9]+)?:([0-9]{12}):[^.]+$",
    identifier: "ChannelUri",
  }),
);

const Channel = Schema.StructWithRest(
  Schema.Struct({
    channelId: Schema.optionalKey(ChannelId),
    channelUri: ChannelUri,
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "Notification medium for users to get alerted for events that occur in application profile. We support SNS topic as a notification channel.",
  identifier: "Channel",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. The allowed characters across services are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length. The allowed characters across services are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "The tags associated with a profiling group." })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const ProfilingGroupArn = Schema.String.check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^arn:aws([-\\w]*):codeguru-profiler:(([a-z]+-)+[0-9]+):([0-9]{12}):profilingGroup\\/[^.]+$",
    identifier: "ProfilingGroupArn",
  }),
);

const Channel_1 = Schema.StructWithRest(
  Schema.Struct({
    channelId: Schema.optionalKey(ChannelId),
    channelUri: ChannelUri,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Notification medium for users to get alerted for events that occur in application profile. We support SNS topic as a notification channel.",
  identifier: "Channel_1",
});

export type AWSProfilingGroupProps = typeof AWSProfilingGroupPropsSchema.Type;

export const AWSProfilingGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "codeguruprofiler",
    resource: "profilinggroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ProfilingGroupName"], ["ComputePlatform"]],
    },
    primaryIdentifier: ["/properties/ProfilingGroupName"],
  });

export const AWSProfilingGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ProfilingGroupName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FunctionName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of the profiling group.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_5,
      ),
    ]),
    ComputePlatform: Schema.optionalKey(ResourceInputAlternatives),
    AgentPermissions: Schema.optionalKey(
      Schema.Struct({
        Principals: Schema.Array(
          Schema.Union([
            Schema.Union([
              ResourceReferenceSchema(
                Schema.Struct({
                  provider: Schema.Literal("aws"),
                  service: Schema.Literal("iam"),
                  resource: Schema.Literal("role"),
                }),
                {
                  value: null,
                  outputs: [
                    {
                      source: ["Arn"],
                      target: [],
                    },
                  ],
                },
              ).annotate({ expected: "ResourceEntity" }),
            ]),
            IamArn,
          ]),
        ).annotate({
          description: "The principals for the agent permissions.",
        }),
      }).annotate({
        description: "The agent permissions attached to this profiling group.",
      }),
    ),
    AnomalyDetectionNotificationConfiguration: Schema.optionalKey(
      Schema.Array(Channel).annotate({
        description:
          "Configuration for Notification Channels for Anomaly Detection feature in CodeGuru Profiler which enables customers to detect anomalies in the application profile for those methods that represent the highest proportion of CPU time or latency",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSProfilingGroupResourceSchema,
);

export type AWSProfilingGroupOutputs =
  typeof AWSProfilingGroupOutputsSchema.Type;

export const AWSProfilingGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(ProfilingGroupArn),
  ProfilingGroupName: Schema.String.annotate({
    description: "The name of the profiling group.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_5,
  ),
});

export type AWSProfilingGroupRequest =
  typeof AWSProfilingGroupRequestSchema.Type;

export const AWSProfilingGroupRequestSchema = Schema.Struct({
  ProfilingGroupName: Schema.String.annotate({
    description: "The name of the profiling group.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_5,
  ),
  ComputePlatform: Schema.optionalKey(ResourceInputAlternatives),
  AgentPermissions: Schema.optionalKey(
    Schema.Struct({
      Principals: Schema.Array(IamArn).annotate({
        description: "The principals for the agent permissions.",
      }),
    }).annotate({
      description: "The agent permissions attached to this profiling group.",
    }),
  ),
  AnomalyDetectionNotificationConfiguration: Schema.optionalKey(
    Schema.Array(Channel_1).annotate({
      description:
        "Configuration for Notification Channels for Anomaly Detection feature in CodeGuru Profiler which enables customers to detect anomalies in the application profile for those methods that represent the highest proportion of CPU time or latency",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSProfilingGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProfilingGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codeguruprofiler"),
  resource: Schema.tag("profilinggroup"),
});

/**
 * The AWSProfilingGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProfilingGroupResource<
  Props = AWSProfilingGroupProps,
> extends ResourceDeclaration<
  typeof AWSProfilingGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSProfilingGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ProfilingGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfilingGroupName() {
    return this.readOutput(
      "ProfilingGroupName",
      AWSProfilingGroupOutputsSchema.fields.ProfilingGroupName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProfilingGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSProfilingGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProfilingGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProfilingGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProfilingGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProfilingGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProfilingGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProfilingGroupResource(fields);
}

/**
 * The AWSProfilingGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProfilingGroup = Effect.fn("AWSProfilingGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSProfilingGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSProfilingGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSProfilingGroupResourceTypeSchema,
      {
        propsSchema: AWSProfilingGroupPropsSchema,
        requestSchema: AWSProfilingGroupRequestSchema,
        outputsSchema: AWSProfilingGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSProfilingGroupResource =
      createAWSProfilingGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
