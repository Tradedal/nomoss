// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9-.]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:ivschat:[a-z0-9-]+:[0-9]+:logging-configuration\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const CloudWatchLogsDestinationConfiguration = Schema.Struct({
  LogGroupName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("logs"),
          resource: Schema.Literal("loggroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["LogGroupName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "Name of the Amazon CloudWatch Logs log group where chat activity will be logged.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ]),
}).annotate({
  description: "CloudWatch destination configuration for IVS Chat logging.",
  identifier: "CloudWatchLogsDestinationConfiguration",
});

const FirehoseDestinationConfiguration = Schema.Struct({
  DeliveryStreamName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kinesisfirehose"),
          resource: Schema.Literal("deliverystream"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DeliveryStreamName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "Name of the Amazon Kinesis Firehose delivery stream where chat activity will be logged.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ]),
}).annotate({
  description:
    "Kinesis Firehose destination configuration for IVS Chat logging.",
  identifier: "FirehoseDestinationConfiguration",
});

const S3DestinationConfiguration = Schema.Struct({
  BucketName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "Name of the Amazon S3 bucket where chat activity will be logged.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_3,
    ),
  ]),
}).annotate({
  description: "S3 destination configuration for IVS Chat logging.",
  identifier: "S3DestinationConfiguration",
});

const DestinationConfiguration = Schema.Struct({
  CloudWatchLogs: Schema.optionalKey(CloudWatchLogsDestinationConfiguration),
  Firehose: Schema.optionalKey(FirehoseDestinationConfiguration),
  S3: Schema.optionalKey(S3DestinationConfiguration),
}).annotate({
  description: "Destination configuration for IVS Chat logging.",
  identifier: "DestinationConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

const CloudWatchLogsDestinationConfiguration_1 = Schema.Struct({
  LogGroupName: Schema.String.annotate({
    description:
      "Name of the Amazon CloudWatch Logs log group where chat activity will be logged.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
}).annotate({
  description: "CloudWatch destination configuration for IVS Chat logging.",
  identifier: "CloudWatchLogsDestinationConfiguration_1",
});

const FirehoseDestinationConfiguration_1 = Schema.Struct({
  DeliveryStreamName: Schema.String.annotate({
    description:
      "Name of the Amazon Kinesis Firehose delivery stream where chat activity will be logged.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
}).annotate({
  description:
    "Kinesis Firehose destination configuration for IVS Chat logging.",
  identifier: "FirehoseDestinationConfiguration_1",
});

const S3DestinationConfiguration_1 = Schema.Struct({
  BucketName: Schema.String.annotate({
    description:
      "Name of the Amazon S3 bucket where chat activity will be logged.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_3,
  ),
}).annotate({
  description: "S3 destination configuration for IVS Chat logging.",
  identifier: "S3DestinationConfiguration_1",
});

const DestinationConfiguration_1 = Schema.Struct({
  CloudWatchLogs: Schema.optionalKey(CloudWatchLogsDestinationConfiguration_1),
  Firehose: Schema.optionalKey(FirehoseDestinationConfiguration_1),
  S3: Schema.optionalKey(S3DestinationConfiguration_1),
}).annotate({
  description: "Destination configuration for IVS Chat logging.",
  identifier: "DestinationConfiguration_1",
});

export type AWSLoggingConfigurationProps =
  typeof AWSLoggingConfigurationPropsSchema.Type;

export const AWSLoggingConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ivschat",
    resource: "loggingconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSLoggingConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DestinationConfiguration: DestinationConfiguration,
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the logging configuration. The value does not need to be unique.",
      }).check(Schema.isMaxCodePoints(128), resourcePattern_4),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSLoggingConfigurationResourceSchema,
);

export type AWSLoggingConfigurationOutputs =
  typeof AWSLoggingConfigurationOutputsSchema.Type;

export const AWSLoggingConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "LoggingConfiguration ARN is automatically generated on creation and assigned as the unique identifier.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_5,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The system-generated ID of the logging configuration.",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_6,
    ),
  ),
  State: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "CREATE_FAILED",
      "DELETING",
      "DELETE_FAILED",
      "UPDATING",
      "UPDATING_FAILED",
      "ACTIVE",
    ]).annotate({
      description:
        "The state of the logging configuration. When the state is ACTIVE, the configuration is ready to log chat content.",
    }),
  ),
});

export type AWSLoggingConfigurationRequest =
  typeof AWSLoggingConfigurationRequestSchema.Type;

export const AWSLoggingConfigurationRequestSchema = Schema.Struct({
  DestinationConfiguration: DestinationConfiguration_1,
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the logging configuration. The value does not need to be unique.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_4),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSLoggingConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLoggingConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivschat"),
  resource: Schema.tag("loggingconfiguration"),
});

/**
 * The AWSLoggingConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLoggingConfigurationResource<
  Props = AWSLoggingConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSLoggingConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLoggingConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSLoggingConfigurationOutputsSchema.fields.Id),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSLoggingConfigurationOutputsSchema.fields.State),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLoggingConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSLoggingConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLoggingConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLoggingConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLoggingConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLoggingConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLoggingConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLoggingConfigurationResource(fields);
}

/**
 * The AWSLoggingConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLoggingConfiguration = Effect.fn("AWSLoggingConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLoggingConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSLoggingConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLoggingConfigurationResourceTypeSchema,
      {
        propsSchema: AWSLoggingConfigurationPropsSchema,
        requestSchema: AWSLoggingConfigurationRequestSchema,
        outputsSchema: AWSLoggingConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLoggingConfigurationResource =
      createAWSLoggingConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
