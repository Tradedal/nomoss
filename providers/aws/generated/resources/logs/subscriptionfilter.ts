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
  "Random",
  "ByLogStream",
]).annotate({
  description:
    "The method used to distribute log data to the destination, which can be either random or grouped by log stream.",
});

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "The list of system fields that are included in the log events sent to the subscription destination. Returns the ``emitSystemFields`` value if it was specified when the subscription filter was created.",
});

export type AWSSubscriptionFilterProps =
  typeof AWSSubscriptionFilterPropsSchema.Type;

export const AWSSubscriptionFilterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "logs",
    resource: "subscriptionfilter",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["FilterName"], ["LogGroupName"]],
    },
    primaryIdentifier: ["/properties/FilterName", "/properties/LogGroupName"],
  });

export const AWSSubscriptionFilterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FilterName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the subscription filter.",
      }),
    ),
    DestinationArn: Schema.Union([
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
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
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
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("alias"),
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
        description: "The Amazon Resource Name (ARN) of the destination.",
      }),
    ]),
    FilterPattern: Schema.String.annotate({
      description:
        "The filtering expressions that restrict what gets delivered to the destination AWS resource. For more information about the filter pattern syntax, see [Filter and Pattern Syntax](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html).",
    }),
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
          "The log group to associate with the subscription filter. All log events that are uploaded to this log group are filtered and delivered to the specified AWS resource if the filter pattern matches the log events.",
      }),
    ]),
    RoleArn: Schema.optionalKey(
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
            "The ARN of an IAM role that grants CWL permissions to deliver ingested log events to the destination stream. You don't need to provide the ARN when you are working with a logical destination for cross-account delivery.",
        }),
      ]),
    ),
    Distribution: Schema.optionalKey(ResourceInputAlternatives),
    ApplyOnTransformedLogs: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "This parameter is valid only for log groups that have an active log transformer. For more information about log transformers, see [PutTransformer](https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutTransformer.html).\n If this value is ``true``, the subscription filter is applied on the transformed version of the log events instead of the original ingested log events.",
      }),
    ),
    FieldSelectionCriteria: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The filter expression that specifies which log events are processed by this subscription filter based on system fields. Returns the ``fieldSelectionCriteria`` value if it was specified when the subscription filter was created.",
      }).check(Schema.isMaxCodePoints(2000)),
    ),
    EmitSystemFields: Schema.optionalKey(ResourceInputItems),
  }),
  AWSSubscriptionFilterResourceSchema,
);

export type AWSSubscriptionFilterOutputs =
  typeof AWSSubscriptionFilterOutputsSchema.Type;

export const AWSSubscriptionFilterOutputsSchema = Schema.Struct({
  FilterName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the subscription filter.",
    }),
  ),
  LogGroupName: Schema.String.annotate({
    description:
      "The log group to associate with the subscription filter. All log events that are uploaded to this log group are filtered and delivered to the specified AWS resource if the filter pattern matches the log events.",
  }),
});

export type AWSSubscriptionFilterRequest =
  typeof AWSSubscriptionFilterRequestSchema.Type;

export const AWSSubscriptionFilterRequestSchema = Schema.Struct({
  FilterName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the subscription filter.",
    }),
  ),
  DestinationArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the destination.",
  }),
  FilterPattern: Schema.String.annotate({
    description:
      "The filtering expressions that restrict what gets delivered to the destination AWS resource. For more information about the filter pattern syntax, see [Filter and Pattern Syntax](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html).",
  }),
  LogGroupName: Schema.String.annotate({
    description:
      "The log group to associate with the subscription filter. All log events that are uploaded to this log group are filtered and delivered to the specified AWS resource if the filter pattern matches the log events.",
  }),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of an IAM role that grants CWL permissions to deliver ingested log events to the destination stream. You don't need to provide the ARN when you are working with a logical destination for cross-account delivery.",
    }),
  ),
  Distribution: Schema.optionalKey(ResourceInputAlternatives),
  ApplyOnTransformedLogs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This parameter is valid only for log groups that have an active log transformer. For more information about log transformers, see [PutTransformer](https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutTransformer.html).\n If this value is ``true``, the subscription filter is applied on the transformed version of the log events instead of the original ingested log events.",
    }),
  ),
  FieldSelectionCriteria: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The filter expression that specifies which log events are processed by this subscription filter based on system fields. Returns the ``fieldSelectionCriteria`` value if it was specified when the subscription filter was created.",
    }).check(Schema.isMaxCodePoints(2000)),
  ),
  EmitSystemFields: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSSubscriptionFilterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubscriptionFilterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("subscriptionfilter"),
});

/**
 * The AWSSubscriptionFilterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubscriptionFilterResource<
  Props = AWSSubscriptionFilterProps,
> extends ResourceDeclaration<
  typeof AWSSubscriptionFilterResourceTypeSchema.Type,
  Props
> {
  /**
   * The FilterName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FilterName() {
    return this.readOutput(
      "FilterName",
      Schema.requiredKey(AWSSubscriptionFilterOutputsSchema.fields.FilterName),
    );
  }
  /**
   * The LogGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LogGroupName() {
    return this.readOutput(
      "LogGroupName",
      AWSSubscriptionFilterOutputsSchema.fields.LogGroupName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSubscriptionFilterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSSubscriptionFilterOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSubscriptionFilterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubscriptionFilterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSubscriptionFilterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubscriptionFilterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubscriptionFilterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubscriptionFilterResource(fields);
}

/**
 * The AWSSubscriptionFilter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubscriptionFilter = Effect.fn("AWSSubscriptionFilter")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSubscriptionFilterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSubscriptionFilterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSubscriptionFilterResourceTypeSchema,
      {
        propsSchema: AWSSubscriptionFilterPropsSchema,
        requestSchema: AWSSubscriptionFilterRequestSchema,
        outputsSchema: AWSSubscriptionFilterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSubscriptionFilterResource =
      createAWSSubscriptionFilterDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
