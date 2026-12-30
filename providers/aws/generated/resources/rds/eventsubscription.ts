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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description:
    "Metadata assigned to an Amazon RDS resource consisting of a key-value pair.\n For more information, see [Tagging Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html) in the *Amazon RDS User Guide* or [Tagging Amazon Aurora and Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Tagging.html) in the *Amazon Aurora User Guide*.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "An optional array of key-value pairs to apply to this subscription.",
  })
  .check(Schema.isMaxLength(50));

const ResourceInputItems_1 = Schema.Array(Schema.String)
  .annotate({
    description:
      'A list of event categories for a particular source type (``SourceType``) that you want to subscribe to. You can see a list of the categories for a given source type in the "Amazon RDS event categories and event messages" section of the [Amazon RDS User Guide](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.Messages.html) or the [Amazon Aurora User Guide](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Events.Messages.html). You can also see this list by using the ``DescribeEventCategories`` operation.',
  })
  .check(Schema.isUnique());

export type AWSEventSubscriptionProps =
  typeof AWSEventSubscriptionPropsSchema.Type;

export const AWSEventSubscriptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rds",
    resource: "eventsubscription",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SubscriptionName"], ["SnsTopicArn"]],
    },
    primaryIdentifier: ["/properties/SubscriptionName"],
  });

export const AWSEventSubscriptionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Tags: Schema.optionalKey(ResourceInputItems),
    SubscriptionName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the subscription.\n Constraints: The name must be less than 255 characters.",
      }).check(Schema.isMaxCodePoints(255)),
    ),
    Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether to activate the subscription. If the event notification subscription isn't activated, the subscription is created but not active.",
      }),
    ),
    EventCategories: Schema.optionalKey(ResourceInputItems_1),
    SnsTopicArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sns"),
            resource: Schema.Literal("topic"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["TopicArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the SNS topic created for event notification. SNS automatically creates the ARN when you create a topic and subscribe to it.\n  RDS doesn't support FIFO (first in, first out) topics. For more information, see [Message ordering and deduplication (FIFO topics)](https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html) in the *Amazon Simple Notification Service Developer Guide*.",
      }),
    ]),
    SourceIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("rds"),
                resource: Schema.Literal("dbcluster"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["DBClusterIdentifier"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("rds"),
                resource: Schema.Literal("dbinstance"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["DBInstanceIdentifier"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      )
        .annotate({
          description:
            "The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens. It can't end with a hyphen or contain two consecutive hyphens.\n Constraints:\n  +  If ``SourceIds`` are supplied, ``SourceType`` must also be provided.\n  +  If the source type is a DB instance, a ``DBInstanceIdentifier`` value must be supplied.\n  +  If the source type is a DB cluster, a ``DBClusterIdentifier`` value must be supplied.\n  +  If the source type is a DB parameter group, a ``DBParameterGroupName`` value must be supplied.\n  +  If the source type is a DB security group, a ``DBSecurityGroupName`` value must be supplied.\n  +  If the source type is a DB snapshot, a ``DBSnapshotIdentifier`` value must be supplied.\n  +  If the source type is a DB cluster snapshot, a ``DBClusterSnapshotIdentifier`` value must be supplied.\n  +  If the source type is an RDS Proxy, a ``DBProxyName`` value must be supplied.",
        })
        .check(Schema.isUnique()),
    ),
    SourceType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you set this parameter to ``db-instance``. For RDS Proxy events, specify ``db-proxy``. If this value isn't specified, all events are returned.\n Valid Values:``db-instance | db-cluster | db-parameter-group | db-security-group | db-snapshot | db-cluster-snapshot | db-proxy | zero-etl | custom-engine-version | blue-green-deployment``",
      }),
    ),
  }),
  AWSEventSubscriptionResourceSchema,
);

export type AWSEventSubscriptionOutputs =
  typeof AWSEventSubscriptionOutputsSchema.Type;

export const AWSEventSubscriptionOutputsSchema = Schema.Struct({
  SubscriptionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the subscription.\n Constraints: The name must be less than 255 characters.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
});

export type AWSEventSubscriptionRequest =
  typeof AWSEventSubscriptionRequestSchema.Type;

export const AWSEventSubscriptionRequestSchema = Schema.Struct({
  Tags: Schema.optionalKey(ResourceInputItems),
  SubscriptionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the subscription.\n Constraints: The name must be less than 255 characters.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to activate the subscription. If the event notification subscription isn't activated, the subscription is created but not active.",
    }),
  ),
  EventCategories: Schema.optionalKey(ResourceInputItems_1),
  SnsTopicArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the SNS topic created for event notification. SNS automatically creates the ARN when you create a topic and subscribe to it.\n  RDS doesn't support FIFO (first in, first out) topics. For more information, see [Message ordering and deduplication (FIFO topics)](https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html) in the *Amazon Simple Notification Service Developer Guide*.",
  }),
  SourceIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens. It can't end with a hyphen or contain two consecutive hyphens.\n Constraints:\n  +  If ``SourceIds`` are supplied, ``SourceType`` must also be provided.\n  +  If the source type is a DB instance, a ``DBInstanceIdentifier`` value must be supplied.\n  +  If the source type is a DB cluster, a ``DBClusterIdentifier`` value must be supplied.\n  +  If the source type is a DB parameter group, a ``DBParameterGroupName`` value must be supplied.\n  +  If the source type is a DB security group, a ``DBSecurityGroupName`` value must be supplied.\n  +  If the source type is a DB snapshot, a ``DBSnapshotIdentifier`` value must be supplied.\n  +  If the source type is a DB cluster snapshot, a ``DBClusterSnapshotIdentifier`` value must be supplied.\n  +  If the source type is an RDS Proxy, a ``DBProxyName`` value must be supplied.",
      })
      .check(Schema.isUnique()),
  ),
  SourceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you set this parameter to ``db-instance``. For RDS Proxy events, specify ``db-proxy``. If this value isn't specified, all events are returned.\n Valid Values:``db-instance | db-cluster | db-parameter-group | db-security-group | db-snapshot | db-cluster-snapshot | db-proxy | zero-etl | custom-engine-version | blue-green-deployment``",
    }),
  ),
});

/**
 * The AWSEventSubscriptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventSubscriptionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("eventsubscription"),
});

/**
 * The AWSEventSubscriptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventSubscriptionResource<
  Props = AWSEventSubscriptionProps,
> extends ResourceDeclaration<
  typeof AWSEventSubscriptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The SubscriptionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscriptionName() {
    return this.readOutput(
      "SubscriptionName",
      Schema.requiredKey(
        AWSEventSubscriptionOutputsSchema.fields.SubscriptionName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventSubscriptionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventSubscriptionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventSubscriptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventSubscriptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventSubscriptionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventSubscriptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventSubscriptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventSubscriptionResource(fields);
}

/**
 * The AWSEventSubscription function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventSubscription = Effect.fn("AWSEventSubscription")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEventSubscriptionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEventSubscriptionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEventSubscriptionResourceTypeSchema,
      {
        propsSchema: AWSEventSubscriptionPropsSchema,
        requestSchema: AWSEventSubscriptionRequestSchema,
        outputsSchema: AWSEventSubscriptionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEventSubscriptionResource =
      createAWSEventSubscriptionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
