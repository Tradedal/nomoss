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
    "^(?=^[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*$).{1,255}$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "cluster",
  "cluster-parameter-group",
  "cluster-security-group",
  "cluster-snapshot",
  "scheduled-action",
]).annotate({
  description: "The type of source that will be generating the events.",
});

const ResourceInputItems = Schema.Array(
  Schema.Literals([
    "configuration",
    "management",
    "monitoring",
    "security",
    "pending",
  ]),
)
  .annotate({
    description:
      "Specifies the Amazon Redshift event categories to be published by the event notification subscription.",
  })
  .check(Schema.isUnique());

const ResourceInputAlternatives_1 = Schema.Literals(["ERROR", "INFO"]).annotate(
  {
    description:
      "Specifies the Amazon Redshift event severity to be published by the event notification subscription.",
  },
);

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description:
    "A list of one or more identifiers of Amazon Redshift source objects.",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag).annotate({
  description: "An array of key-value pairs to apply to this resource.",
});

export type AWSEventSubscriptionProps =
  typeof AWSEventSubscriptionPropsSchema.Type;

export const AWSEventSubscriptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "redshift",
    resource: "eventsubscription",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SubscriptionName"]],
    },
    primaryIdentifier: ["/properties/SubscriptionName"],
  });

export const AWSEventSubscriptionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SourceType: Schema.optionalKey(ResourceInputAlternatives),
    EventCategories: Schema.optionalKey(ResourceInputItems),
    Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A boolean value; set to true to activate the subscription, and set to false to create the subscription but not activate it.",
      }),
    ),
    Severity: Schema.optionalKey(ResourceInputAlternatives_1),
    SubscriptionName: Schema.String.annotate({
      description:
        "The name of the Amazon Redshift event notification subscription",
    }).check(resourcePattern_1),
    SourceIds: Schema.optionalKey(ResourceInputItems_1),
    SnsTopicArn: Schema.optionalKey(
      Schema.Union([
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
            "The Amazon Resource Name (ARN) of the Amazon SNS topic used to transmit the event notifications.",
        }),
      ]),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSEventSubscriptionResourceSchema,
);

export type AWSEventSubscriptionOutputs =
  typeof AWSEventSubscriptionOutputsSchema.Type;

export const AWSEventSubscriptionOutputsSchema = Schema.Struct({
  CustomerAwsId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS account associated with the Amazon Redshift event notification subscription.",
    }),
  ),
  CustSubscriptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Amazon Redshift event notification subscription.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["active", "no-permission", "topic-not-exist"]).annotate({
      description:
        "The status of the Amazon Redshift event notification subscription.",
    }),
  ),
  SubscriptionCreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time the Amazon Redshift event notification subscription was created.",
    }),
  ),
  SourceIdsList: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of the sources that publish events to the Amazon Redshift event notification subscription.",
    }),
  ),
  EventCategoriesList: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The list of Amazon Redshift event categories specified in the event notification subscription.",
      })
      .check(Schema.isUnique()),
  ),
  SubscriptionName: Schema.String.annotate({
    description:
      "The name of the Amazon Redshift event notification subscription",
  }).check(resourcePattern_1),
});

export type AWSEventSubscriptionRequest =
  typeof AWSEventSubscriptionRequestSchema.Type;

export const AWSEventSubscriptionRequestSchema = Schema.Struct({
  SourceType: Schema.optionalKey(ResourceInputAlternatives),
  EventCategories: Schema.optionalKey(ResourceInputItems),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A boolean value; set to true to activate the subscription, and set to false to create the subscription but not activate it.",
    }),
  ),
  Severity: Schema.optionalKey(ResourceInputAlternatives_1),
  SubscriptionName: Schema.String.annotate({
    description:
      "The name of the Amazon Redshift event notification subscription",
  }).check(resourcePattern_1),
  SourceIds: Schema.optionalKey(ResourceInputItems_1),
  SnsTopicArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon SNS topic used to transmit the event notifications.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_2),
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
  service: Schema.tag("redshift"),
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
   * The CustomerAwsId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CustomerAwsId() {
    return this.readOutput(
      "CustomerAwsId",
      Schema.requiredKey(
        AWSEventSubscriptionOutputsSchema.fields.CustomerAwsId,
      ),
    );
  }
  /**
   * The CustSubscriptionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CustSubscriptionId() {
    return this.readOutput(
      "CustSubscriptionId",
      Schema.requiredKey(
        AWSEventSubscriptionOutputsSchema.fields.CustSubscriptionId,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSEventSubscriptionOutputsSchema.fields.Status),
    );
  }
  /**
   * The SubscriptionCreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscriptionCreationTime() {
    return this.readOutput(
      "SubscriptionCreationTime",
      Schema.requiredKey(
        AWSEventSubscriptionOutputsSchema.fields.SubscriptionCreationTime,
      ),
    );
  }
  /**
   * The SourceIdsList getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceIdsList() {
    return this.readOutput(
      "SourceIdsList",
      Schema.requiredKey(
        AWSEventSubscriptionOutputsSchema.fields.SourceIdsList,
      ),
    );
  }
  /**
   * The EventCategoriesList getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EventCategoriesList() {
    return this.readOutput(
      "EventCategoriesList",
      Schema.requiredKey(
        AWSEventSubscriptionOutputsSchema.fields.EventCategoriesList,
      ),
    );
  }
  /**
   * The SubscriptionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscriptionName() {
    return this.readOutput(
      "SubscriptionName",
      AWSEventSubscriptionOutputsSchema.fields.SubscriptionName,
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
