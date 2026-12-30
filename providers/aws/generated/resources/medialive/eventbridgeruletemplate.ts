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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn.+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[^\\s]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:.+:medialive:.+:eventbridge-rule-template:.+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^(aws-)?[0-9]{7}$", "u"),
);

const EventBridgeRuleTemplateTarget = Schema.Struct({
  Arn: Schema.String.annotate({
    description:
      "Target ARNs must be either an SNS topic or CloudWatch log group.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({
  description: "The target to which to send matching events.",
  identifier: "EventBridgeRuleTemplateTarget",
});

const ResourceInputItems = Schema.Array(EventBridgeRuleTemplateTarget).annotate(
  {
    description:
      "Placeholder documentation for __listOfEventBridgeRuleTemplateTarget",
  },
);

const EventBridgeRuleTemplateEventType = Schema.Literals([
  "MEDIALIVE_MULTIPLEX_ALERT",
  "MEDIALIVE_MULTIPLEX_STATE_CHANGE",
  "MEDIALIVE_CHANNEL_ALERT",
  "MEDIALIVE_CHANNEL_INPUT_CHANGE",
  "MEDIALIVE_CHANNEL_STATE_CHANGE",
  "MEDIAPACKAGE_INPUT_NOTIFICATION",
  "MEDIAPACKAGE_KEY_PROVIDER_NOTIFICATION",
  "MEDIAPACKAGE_HARVEST_JOB_NOTIFICATION",
  "SIGNAL_MAP_ACTIVE_ALARM",
  "MEDIACONNECT_ALERT",
  "MEDIACONNECT_SOURCE_HEALTH",
  "MEDIACONNECT_OUTPUT_HEALTH",
  "MEDIACONNECT_FLOW_STATUS_CHANGE",
]).annotate({
  description: "The type of event to match with the rule.",
  identifier: "EventBridgeRuleTemplateEventType",
});

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.annotate({
      description: "Placeholder documentation for __string",
    }),
    ResourceOutputSchema(
      Schema.String.annotate({
        description: "Placeholder documentation for __string",
      }),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "Represents the tags associated with a resource.",
  identifier: "TagMap",
});

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.annotate({
    description: "Placeholder documentation for __string",
  }),
).annotate({
  description: "Represents the tags associated with a resource.",
  identifier: "TagMap_1",
});

export type AWSEventBridgeRuleTemplateProps =
  typeof AWSEventBridgeRuleTemplatePropsSchema.Type;

export const AWSEventBridgeRuleTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "medialive",
    resource: "eventbridgeruletemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Tags"]],
    },
    primaryIdentifier: ["/properties/Identifier"],
  });

export const AWSEventBridgeRuleTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A resource's optional description.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    EventTargets: Schema.optionalKey(ResourceInputItems),
    EventType: EventBridgeRuleTemplateEventType,
    GroupIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An eventbridge rule template group's identifier. Can be either be its id or current name.",
      }).check(resourcePattern_3),
    ),
    Name: Schema.String.annotate({
      description:
        "A resource's name. Names must be unique within the scope of a resource type in a specific region.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSEventBridgeRuleTemplateResourceSchema,
);

export type AWSEventBridgeRuleTemplateOutputs =
  typeof AWSEventBridgeRuleTemplateOutputsSchema.Type;

export const AWSEventBridgeRuleTemplateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "An eventbridge rule template's ARN (Amazon Resource Name)",
    }).check(resourcePattern_4),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Placeholder documentation for __timestampIso8601",
      format: "date-time",
    }),
  ),
  GroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An eventbridge rule template group's id. AWS provided template groups have ids that start with `aws-`",
    }).check(
      Schema.isMinCodePoints(7),
      Schema.isMaxCodePoints(11),
      resourcePattern_5,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An eventbridge rule template's id. AWS provided templates have ids that start with `aws-`",
    }).check(
      Schema.isMinCodePoints(7),
      Schema.isMaxCodePoints(11),
      resourcePattern_5,
    ),
  ),
  Identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "Placeholder documentation for __string",
    }),
  ),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Placeholder documentation for __timestampIso8601",
      format: "date-time",
    }),
  ),
});

export type AWSEventBridgeRuleTemplateRequest =
  typeof AWSEventBridgeRuleTemplateRequestSchema.Type;

export const AWSEventBridgeRuleTemplateRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A resource's optional description.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  EventTargets: Schema.optionalKey(ResourceInputItems),
  EventType: EventBridgeRuleTemplateEventType,
  GroupIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An eventbridge rule template group's identifier. Can be either be its id or current name.",
    }).check(resourcePattern_3),
  ),
  Name: Schema.String.annotate({
    description:
      "A resource's name. Names must be unique within the scope of a resource type in a specific region.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSEventBridgeRuleTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventBridgeRuleTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("eventbridgeruletemplate"),
});

/**
 * The AWSEventBridgeRuleTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventBridgeRuleTemplateResource<
  Props = AWSEventBridgeRuleTemplateProps,
> extends ResourceDeclaration<
  typeof AWSEventBridgeRuleTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEventBridgeRuleTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSEventBridgeRuleTemplateOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The GroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupId() {
    return this.readOutput(
      "GroupId",
      Schema.requiredKey(
        AWSEventBridgeRuleTemplateOutputsSchema.fields.GroupId,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEventBridgeRuleTemplateOutputsSchema.fields.Id),
    );
  }
  /**
   * The Identifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Identifier() {
    return this.readOutput(
      "Identifier",
      Schema.requiredKey(
        AWSEventBridgeRuleTemplateOutputsSchema.fields.Identifier,
      ),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(
        AWSEventBridgeRuleTemplateOutputsSchema.fields.ModifiedAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSEventBridgeRuleTemplateOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSEventBridgeRuleTemplateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEventBridgeRuleTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventBridgeRuleTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventBridgeRuleTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventBridgeRuleTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventBridgeRuleTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventBridgeRuleTemplateResource(fields);
}

/**
 * The AWSEventBridgeRuleTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventBridgeRuleTemplate = Effect.fn(
  "AWSEventBridgeRuleTemplate",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEventBridgeRuleTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSEventBridgeRuleTemplatePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEventBridgeRuleTemplateResourceTypeSchema,
    {
      propsSchema: AWSEventBridgeRuleTemplatePropsSchema,
      requestSchema: AWSEventBridgeRuleTemplateRequestSchema,
      outputsSchema: AWSEventBridgeRuleTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEventBridgeRuleTemplateResource =
    createAWSEventBridgeRuleTemplateDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
