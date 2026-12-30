// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const AlarmName = Schema.String.annotate({
  description: "Name of an alarm",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "AlarmName",
  }),
);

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

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the AlarmMuteRule",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the AlarmMuteRule",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Rule: Schema.Struct({
    Schedule: Schema.Struct({
      Expression: Schema.String.annotate({
        description: "The expression of the schedule",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
      Duration: Schema.String.annotate({
        description: "The duration of the schedule when it triggers",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
      Timezone: Schema.optionalKey(
        Schema.String.annotate({
          description: "The timezone of the schedule",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
      ),
    }).annotate({ description: "Schedule for the mute to be active" }),
  }).annotate({ description: "The rule for the mute" }),
  MuteTargets: Schema.optionalKey(
    Schema.Struct({
      AlarmNames: Schema.Array(AlarmName)
        .annotate({
          description: "The alarm names to be mute by the AlarmMuteRule",
        })
        .check(Schema.isMaxLength(500), Schema.isUnique()),
    }).annotate({ description: "Targets to be muted" }),
  ),
  StartDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date, with the same timezone offset as "ScheduleTimezone", after which the alarm mute rule will become active.',
    }),
  ),
  ExpireDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date, with the same timezone offset as "ScheduleTimezone" after which the alarm mute rule will be expired.',
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSAlarmMuteRuleProps = typeof AWSAlarmMuteRulePropsSchema.Type;

export const AWSAlarmMuteRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudwatch",
    resource: "alarmmuterule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSAlarmMuteRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAlarmMuteRuleResourceSchema,
);

export type AWSAlarmMuteRuleOutputs = typeof AWSAlarmMuteRuleOutputsSchema.Type;

export const AWSAlarmMuteRuleOutputsSchema = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.Literals(["SCHEDULED", "ACTIVE", "EXPIRED"]).annotate({
      description: "The current status of the AlarmMuteRule",
    }),
  ),
  LastUpdatedTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: "The last update timestamp of the alarm mute schedule",
    }),
  ),
  MuteType: Schema.optionalKey(
    Schema.String.annotate({ description: "The mute type of the alarm mute " }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the AlarmMuteRule",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1600)),
  ),
});

export type AWSAlarmMuteRuleRequest = typeof AWSAlarmMuteRuleRequestSchema.Type;

export const AWSAlarmMuteRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSAlarmMuteRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAlarmMuteRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudwatch"),
  resource: Schema.tag("alarmmuterule"),
});

/**
 * The AWSAlarmMuteRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAlarmMuteRuleResource<
  Props = AWSAlarmMuteRuleProps,
> extends ResourceDeclaration<
  typeof AWSAlarmMuteRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSAlarmMuteRuleOutputsSchema.fields.Status),
    );
  }
  /**
   * The LastUpdatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTimestamp() {
    return this.readOutput(
      "LastUpdatedTimestamp",
      Schema.requiredKey(
        AWSAlarmMuteRuleOutputsSchema.fields.LastUpdatedTimestamp,
      ),
    );
  }
  /**
   * The MuteType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MuteType() {
    return this.readOutput(
      "MuteType",
      Schema.requiredKey(AWSAlarmMuteRuleOutputsSchema.fields.MuteType),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAlarmMuteRuleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAlarmMuteRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAlarmMuteRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAlarmMuteRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAlarmMuteRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAlarmMuteRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAlarmMuteRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAlarmMuteRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAlarmMuteRuleResource(fields);
}

/**
 * The AWSAlarmMuteRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAlarmMuteRule = Effect.fn("AWSAlarmMuteRule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAlarmMuteRuleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAlarmMuteRulePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAlarmMuteRuleResourceTypeSchema,
      {
        propsSchema: AWSAlarmMuteRulePropsSchema,
        requestSchema: AWSAlarmMuteRuleRequestSchema,
        outputsSchema: AWSAlarmMuteRuleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAlarmMuteRuleResource =
      createAWSAlarmMuteRuleDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
