// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const KinesisStreamConfig = Schema.Struct({
  RoleArn: Schema.Union([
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
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of an IAMlong (IAM) role that CloudFront can use to send real-time log data to your Kinesis data stream.\n For more information the IAM role, see [Real-time log configuration IAM role](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-iam-role) in the *Amazon CloudFront Developer Guide*.",
    }),
  ]),
  StreamArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kinesis"),
          resource: Schema.Literal("stream"),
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
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Kinesis data stream where you are sending real-time log data.",
    }),
  ]),
}).annotate({
  description:
    "Contains information about the Amazon Kinesis data stream where you are sending real-time log data.",
  identifier: "KinesisStreamConfig",
});

const EndPoint = Schema.Struct({
  KinesisStreamConfig: KinesisStreamConfig,
  StreamType: Schema.String.annotate({
    description:
      "The type of data stream where you are sending real-time log data. The only valid value is ``Kinesis``.",
  }),
}).annotate({
  description:
    "Contains information about the Amazon Kinesis data stream where you are sending real-time log data for this real-time log configuration.",
  identifier: "EndPoint",
});

const ResourceInputItems = Schema.Array(Schema.String)
  .annotate({
    description:
      "A list of fields that are included in each real-time log record. In an API response, the fields are provided in the same order in which they are sent to the Amazon Kinesis data stream.\n For more information about fields, see [Real-time log configuration fields](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields) in the *Amazon CloudFront Developer Guide*.",
  })
  .check(Schema.isMinLength(1));

const KinesisStreamConfig_1 = Schema.Struct({
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of an IAMlong (IAM) role that CloudFront can use to send real-time log data to your Kinesis data stream.\n For more information the IAM role, see [Real-time log configuration IAM role](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-iam-role) in the *Amazon CloudFront Developer Guide*.",
  }),
  StreamArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the Kinesis data stream where you are sending real-time log data.",
  }),
}).annotate({
  description:
    "Contains information about the Amazon Kinesis data stream where you are sending real-time log data.",
  identifier: "KinesisStreamConfig_1",
});

const EndPoint_1 = Schema.Struct({
  KinesisStreamConfig: KinesisStreamConfig_1,
  StreamType: Schema.String.annotate({
    description:
      "The type of data stream where you are sending real-time log data. The only valid value is ``Kinesis``.",
  }),
}).annotate({
  description:
    "Contains information about the Amazon Kinesis data stream where you are sending real-time log data for this real-time log configuration.",
  identifier: "EndPoint_1",
});

export type AWSRealtimeLogConfigProps =
  typeof AWSRealtimeLogConfigPropsSchema.Type;

export const AWSRealtimeLogConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "realtimelogconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSRealtimeLogConfigPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EndPoints: Schema.Array(EndPoint)
      .annotate({
        description:
          "Contains information about the Amazon Kinesis data stream where you are sending real-time log data for this real-time log configuration.",
      })
      .check(Schema.isMinLength(1)),
    Fields: ResourceInputItems,
    Name: Schema.String.annotate({
      description: "The unique name of this real-time log configuration.",
    }),
    SamplingRate: Schema.Number.annotate({
      description:
        "The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. The sampling rate is an integer between 1 and 100, inclusive.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
      Schema.isMultipleOf(1),
    ),
  }),
  AWSRealtimeLogConfigResourceSchema,
);

export type AWSRealtimeLogConfigOutputs =
  typeof AWSRealtimeLogConfigOutputsSchema.Type;

export const AWSRealtimeLogConfigOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSRealtimeLogConfigRequest =
  typeof AWSRealtimeLogConfigRequestSchema.Type;

export const AWSRealtimeLogConfigRequestSchema = Schema.Struct({
  EndPoints: Schema.Array(EndPoint_1)
    .annotate({
      description:
        "Contains information about the Amazon Kinesis data stream where you are sending real-time log data for this real-time log configuration.",
    })
    .check(Schema.isMinLength(1)),
  Fields: ResourceInputItems,
  Name: Schema.String.annotate({
    description: "The unique name of this real-time log configuration.",
  }),
  SamplingRate: Schema.Number.annotate({
    description:
      "The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. The sampling rate is an integer between 1 and 100, inclusive.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
    Schema.isMultipleOf(1),
  ),
});

/**
 * The AWSRealtimeLogConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRealtimeLogConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("realtimelogconfig"),
});

/**
 * The AWSRealtimeLogConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRealtimeLogConfigResource<
  Props = AWSRealtimeLogConfigProps,
> extends ResourceDeclaration<
  typeof AWSRealtimeLogConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRealtimeLogConfigOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRealtimeLogConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRealtimeLogConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRealtimeLogConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRealtimeLogConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRealtimeLogConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRealtimeLogConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRealtimeLogConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRealtimeLogConfigResource(fields);
}

/**
 * The AWSRealtimeLogConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRealtimeLogConfig = Effect.fn("AWSRealtimeLogConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRealtimeLogConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRealtimeLogConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRealtimeLogConfigResourceTypeSchema,
      {
        propsSchema: AWSRealtimeLogConfigPropsSchema,
        requestSchema: AWSRealtimeLogConfigRequestSchema,
        outputsSchema: AWSRealtimeLogConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRealtimeLogConfigResource =
      createAWSRealtimeLogConfigDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
