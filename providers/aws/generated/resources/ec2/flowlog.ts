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

const ResourceInputAlternatives = Schema.Literals([
  "cloud-watch-logs",
  "s3",
  "kinesis-data-firehose",
]).annotate({
  description:
    "Specifies the type of destination to which the flow log data is to be published. Flow log data can be published to CloudWatch Logs or Amazon S3.",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "NetworkInterface",
  "Subnet",
  "VPC",
  "TransitGateway",
  "TransitGatewayAttachment",
  "RegionalNatGateway",
]).annotate({
  description:
    "The type of resource for which to create the flow log. For example, if you specified a VPC ID for the ResourceId property, specify VPC for this property.",
});

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "The tags to apply to the flow logs.",
});

const ResourceInputAlternatives_2 = Schema.Literals([
  "ACCEPT",
  "ALL",
  "REJECT",
]).annotate({
  description:
    "The type of traffic to log. You can log traffic that the resource accepts or rejects, or all traffic.",
});

const ResourceInputProperties = Schema.Struct({
  FileFormat: Schema.Literals(["plain-text", "parquet"]),
  HiveCompatiblePartitions: Schema.Boolean,
  PerHourPartition: Schema.Boolean,
});

const TagFieldSpecification = Schema.Struct({
  ResourceType: Schema.String,
  TagKeys: Schema.Array(Schema.String),
}).annotate({ identifier: "TagFieldSpecification" });

const ResourceInputItems_1 = Schema.Array(TagFieldSpecification)
  .annotate({
    description:
      "The resource types and associated tags for EC2 resources associated with the EC2 Tags feature for log enrichment.",
  })
  .check(Schema.isUnique());

export type AWSFlowLogProps = typeof AWSFlowLogPropsSchema.Type;

export const AWSFlowLogResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "flowlog",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["DeliverCrossAccountRole"],
      ["DeliverLogsPermissionArn"],
      ["LogGroupName"],
      ["LogDestination"],
      ["ResourceId"],
      ["TrafficType"],
      ["LogDestinationType"],
      ["ResourceType"],
      ["LogFormat"],
      ["MaxAggregationInterval"],
      ["DestinationOptions"],
      ["TagFieldSpecifications"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSFlowLogPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DeliverCrossAccountRole: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ARN of the IAM role that allows Amazon EC2 to publish flow logs across accounts.",
      }),
    ),
    DeliverLogsPermissionArn: Schema.optionalKey(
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
        Schema.String.annotate({
          description:
            "The ARN for the IAM role that permits Amazon EC2 to publish flow logs to a CloudWatch Logs log group in your account. If you specify LogDestinationType as s3 or kinesis-data-firehose, do not specify DeliverLogsPermissionArn or LogGroupName.",
        }),
      ]),
    ),
    LogDestination: Schema.optionalKey(
      Schema.Union([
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
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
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
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "Specifies the destination to which the flow log data is to be published. Flow log data can be published to a CloudWatch Logs log group, an Amazon S3 bucket, or a Kinesis Firehose stream. The value specified for this parameter depends on the value specified for LogDestinationType.",
        }),
      ]),
    ),
    LogDestinationType: Schema.optionalKey(ResourceInputAlternatives),
    LogFormat: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The fields to include in the flow log record, in the order in which they should appear.",
      }),
    ),
    LogGroupName: Schema.optionalKey(
      Schema.Union([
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
            "The name of a new or existing CloudWatch Logs log group where Amazon EC2 publishes your flow logs. If you specify LogDestinationType as s3 or kinesis-data-firehose, do not specify DeliverLogsPermissionArn or LogGroupName.",
        }),
      ]),
    ),
    MaxAggregationInterval: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum interval of time during which a flow of packets is captured and aggregated into a flow log record. You can specify 60 seconds (1 minute) or 600 seconds (10 minutes).",
      }).check(Schema.isInt()),
    ),
    ResourceId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpc"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("subnet"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["SubnetId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("transitgateway"),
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
          "The ID of the subnet, network interface, or VPC for which you want to create a flow log.",
      }),
    ]),
    ResourceType: ResourceInputAlternatives_1,
    Tags: Schema.optionalKey(ResourceInputItems),
    TrafficType: Schema.optionalKey(ResourceInputAlternatives_2),
    DestinationOptions: Schema.optionalKey(ResourceInputProperties),
    TagFieldSpecifications: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSFlowLogResourceSchema,
);

export type AWSFlowLogOutputs = typeof AWSFlowLogOutputsSchema.Type;

export const AWSFlowLogOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The Flow Log ID" }),
  ),
});

export type AWSFlowLogRequest = typeof AWSFlowLogRequestSchema.Type;

export const AWSFlowLogRequestSchema = Schema.Struct({
  DeliverCrossAccountRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the IAM role that allows Amazon EC2 to publish flow logs across accounts.",
    }),
  ),
  DeliverLogsPermissionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN for the IAM role that permits Amazon EC2 to publish flow logs to a CloudWatch Logs log group in your account. If you specify LogDestinationType as s3 or kinesis-data-firehose, do not specify DeliverLogsPermissionArn or LogGroupName.",
    }),
  ),
  LogDestination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the destination to which the flow log data is to be published. Flow log data can be published to a CloudWatch Logs log group, an Amazon S3 bucket, or a Kinesis Firehose stream. The value specified for this parameter depends on the value specified for LogDestinationType.",
    }),
  ),
  LogDestinationType: Schema.optionalKey(ResourceInputAlternatives),
  LogFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The fields to include in the flow log record, in the order in which they should appear.",
    }),
  ),
  LogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of a new or existing CloudWatch Logs log group where Amazon EC2 publishes your flow logs. If you specify LogDestinationType as s3 or kinesis-data-firehose, do not specify DeliverLogsPermissionArn or LogGroupName.",
    }),
  ),
  MaxAggregationInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum interval of time during which a flow of packets is captured and aggregated into a flow log record. You can specify 60 seconds (1 minute) or 600 seconds (10 minutes).",
    }).check(Schema.isInt()),
  ),
  ResourceId: Schema.String.annotate({
    description:
      "The ID of the subnet, network interface, or VPC for which you want to create a flow log.",
  }),
  ResourceType: ResourceInputAlternatives_1,
  Tags: Schema.optionalKey(ResourceInputItems),
  TrafficType: Schema.optionalKey(ResourceInputAlternatives_2),
  DestinationOptions: Schema.optionalKey(ResourceInputProperties),
  TagFieldSpecifications: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSFlowLogResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowLogResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("flowlog"),
});

/**
 * The AWSFlowLogResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowLogResource<
  Props = AWSFlowLogProps,
> extends ResourceDeclaration<typeof AWSFlowLogResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFlowLogOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowLogOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFlowLogOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowLogDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowLogDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFlowLogResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowLogResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowLogResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowLogResource(fields);
}

/**
 * The AWSFlowLog function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlowLog = Effect.fn("AWSFlowLog")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFlowLogProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFlowLogPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFlowLogResourceTypeSchema,
    {
      propsSchema: AWSFlowLogPropsSchema,
      requestSchema: AWSFlowLogRequestSchema,
      outputsSchema: AWSFlowLogOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFlowLogResource = createAWSFlowLogDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
