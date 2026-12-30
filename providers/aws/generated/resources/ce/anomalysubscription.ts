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
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "(^[a-zA-Z0-9.!#$%&'*+=?^_‘{|}~-]+@[a-zA-Z0-9_-]+(\\.[a-zA-Z0-9_-]+)+$)|(^arn:(aws[a-zA-Z-]*):sns:[a-zA-Z0-9-]+:[0-9]{12}:[a-zA-Z0-9_-]+(\\.fifo)?$)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:).*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[\\S\\s]*", "u"),
);

const Arn = Schema.String.annotate({ description: "Subscription ARN" }).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
    identifier: "Arn",
  }),
);

const ResourceInputAlternatives = Schema.Literals(["CONFIRMED", "DECLINED"]);

const ResourceInputAlternatives_1 = Schema.Literals(["EMAIL", "SNS"]);

const Subscriber = Schema.Struct({
  Address: Schema.Union([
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
    Schema.String.check(resourcePattern_2),
  ]),
  Status: Schema.optionalKey(ResourceInputAlternatives),
  Type: ResourceInputAlternatives_1,
}).annotate({ identifier: "Subscriber" });

const ResourceInputAlternatives_2 = Schema.Literals([
  "DAILY",
  "IMMEDIATE",
  "WEEKLY",
]).annotate({
  description: "The frequency at which anomaly reports are sent over email. ",
});

const ResourceTag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name for the tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "ResourceTag",
});

const ResourceInputItems = Schema.Array(ResourceTag)
  .annotate({ description: "Tags to assign to subscription." })
  .check(Schema.isMinLength(0), Schema.isMaxLength(200));

const Subscriber_1 = Schema.Struct({
  Address: Schema.String.check(resourcePattern_2),
  Status: Schema.optionalKey(ResourceInputAlternatives),
  Type: ResourceInputAlternatives_1,
}).annotate({ identifier: "Subscriber_1" });

export type AWSAnomalySubscriptionProps =
  typeof AWSAnomalySubscriptionPropsSchema.Type;

export const AWSAnomalySubscriptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ce",
    resource: "anomalysubscription",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceTags"]],
    },
    primaryIdentifier: ["/properties/SubscriptionArn"],
  });

export const AWSAnomalySubscriptionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SubscriptionName: Schema.String.annotate({
      description: "The name of the subscription.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
    MonitorArnList: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ce"),
              resource: Schema.Literal("anomalymonitor"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["MonitorArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Arn,
      ]),
    ).annotate({ description: "A list of cost anomaly monitors." }),
    Subscribers: Schema.Array(Subscriber).annotate({
      description: "A list of subscriber",
    }),
    Threshold: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The dollar value that triggers a notification if the threshold is exceeded. ",
      }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(0)),
    ),
    ThresholdExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An Expression object in JSON String format used to specify the anomalies that you want to generate alerts for.",
      }),
    ),
    Frequency: ResourceInputAlternatives_2,
    ResourceTags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSAnomalySubscriptionResourceSchema,
);

export type AWSAnomalySubscriptionOutputs =
  typeof AWSAnomalySubscriptionOutputsSchema.Type;

export const AWSAnomalySubscriptionOutputsSchema = Schema.Struct({
  SubscriptionArn: Schema.optionalKey(Arn),
  AccountId: Schema.optionalKey(
    Schema.String.annotate({ description: "The accountId" }).check(
      Schema.isMaxCodePoints(1024),
    ),
  ),
});

export type AWSAnomalySubscriptionRequest =
  typeof AWSAnomalySubscriptionRequestSchema.Type;

export const AWSAnomalySubscriptionRequestSchema = Schema.Struct({
  SubscriptionName: Schema.String.annotate({
    description: "The name of the subscription.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
  MonitorArnList: Schema.Array(Arn).annotate({
    description: "A list of cost anomaly monitors.",
  }),
  Subscribers: Schema.Array(Subscriber_1).annotate({
    description: "A list of subscriber",
  }),
  Threshold: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The dollar value that triggers a notification if the threshold is exceeded. ",
    }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  ThresholdExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An Expression object in JSON String format used to specify the anomalies that you want to generate alerts for.",
    }),
  ),
  Frequency: ResourceInputAlternatives_2,
  ResourceTags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSAnomalySubscriptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAnomalySubscriptionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ce"),
  resource: Schema.tag("anomalysubscription"),
});

/**
 * The AWSAnomalySubscriptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAnomalySubscriptionResource<
  Props = AWSAnomalySubscriptionProps,
> extends ResourceDeclaration<
  typeof AWSAnomalySubscriptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The SubscriptionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscriptionArn() {
    return this.readOutput(
      "SubscriptionArn",
      Schema.requiredKey(
        AWSAnomalySubscriptionOutputsSchema.fields.SubscriptionArn,
      ),
    );
  }
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSAnomalySubscriptionOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAnomalySubscriptionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSAnomalySubscriptionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAnomalySubscriptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAnomalySubscriptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAnomalySubscriptionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAnomalySubscriptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAnomalySubscriptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAnomalySubscriptionResource(fields);
}

/**
 * The AWSAnomalySubscription function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAnomalySubscription = Effect.fn("AWSAnomalySubscription")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAnomalySubscriptionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAnomalySubscriptionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAnomalySubscriptionResourceTypeSchema,
      {
        propsSchema: AWSAnomalySubscriptionPropsSchema,
        requestSchema: AWSAnomalySubscriptionRequestSchema,
        outputsSchema: AWSAnomalySubscriptionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAnomalySubscriptionResource =
      createAWSAnomalySubscriptionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
