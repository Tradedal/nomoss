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
    "^arn:aws[a-z0-9-]*:sns:[a-z0-9-]+:\\d{12}:[^:]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const SnsChannelConfig = Schema.Struct({
  TopicArn: Schema.optionalKey(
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
      Schema.String.check(
        Schema.isMinCodePoints(36),
        Schema.isMaxCodePoints(1024),
        resourcePattern_1,
      ),
    ]),
  ),
}).annotate({
  description:
    "Information about a notification channel configured in DevOps Guru to send notifications when insights are created.",
  identifier: "SnsChannelConfig",
});

const InsightSeverity = Schema.Literals(["LOW", "MEDIUM", "HIGH"]).annotate({
  description: "DevOps Guru Insight Severity Enum",
  identifier: "InsightSeverity",
});

const InsightSeveritiesFilterList = Schema.Array(InsightSeverity)
  .annotate({ description: "DevOps Guru insight severities to filter for" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(3).annotate({
      expected: "a value with a length of at most 3",
      identifier: "InsightSeveritiesFilterList",
    }),
  );

const NotificationMessageType = Schema.Literals([
  "NEW_INSIGHT",
  "CLOSED_INSIGHT",
  "NEW_ASSOCIATION",
  "SEVERITY_UPGRADED",
  "NEW_RECOMMENDATION",
]).annotate({
  description: "DevOps Guru NotificationMessageType Enum",
  identifier: "NotificationMessageType",
});

const NotificationMessageTypesFilterList = Schema.Array(NotificationMessageType)
  .annotate({ description: "DevOps Guru message types to filter for" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(5).annotate({
      expected: "a value with a length of at most 5",
      identifier: "NotificationMessageTypesFilterList",
    }),
  );

const NotificationFilterConfig = Schema.Struct({
  Severities: Schema.optionalKey(InsightSeveritiesFilterList),
  MessageTypes: Schema.optionalKey(NotificationMessageTypesFilterList),
}).annotate({
  description:
    "Information about filters of a notification channel configured in DevOpsGuru to filter for insights.",
  identifier: "NotificationFilterConfig",
});

const NotificationChannelConfig = Schema.Struct({
  Sns: Schema.optionalKey(SnsChannelConfig),
  Filters: Schema.optionalKey(NotificationFilterConfig),
}).annotate({
  description:
    "Information about notification channels you have configured with DevOps Guru.",
  identifier: "NotificationChannelConfig",
});

const SnsChannelConfig_1 = Schema.Struct({
  TopicArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(1024),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description:
    "Information about a notification channel configured in DevOps Guru to send notifications when insights are created.",
  identifier: "SnsChannelConfig_1",
});

const NotificationChannelConfig_1 = Schema.Struct({
  Sns: Schema.optionalKey(SnsChannelConfig_1),
  Filters: Schema.optionalKey(NotificationFilterConfig),
}).annotate({
  description:
    "Information about notification channels you have configured with DevOps Guru.",
  identifier: "NotificationChannelConfig_1",
});

export type AWSNotificationChannelProps =
  typeof AWSNotificationChannelPropsSchema.Type;

export const AWSNotificationChannelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "devopsguru",
    resource: "notificationchannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Config"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSNotificationChannelPropsSchema = annotateResourceSchema(
  Schema.Struct({ Config: NotificationChannelConfig }),
  AWSNotificationChannelResourceSchema,
);

export type AWSNotificationChannelOutputs =
  typeof AWSNotificationChannelOutputsSchema.Type;

export const AWSNotificationChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of a notification channel.",
    }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
});

export type AWSNotificationChannelRequest =
  typeof AWSNotificationChannelRequestSchema.Type;

export const AWSNotificationChannelRequestSchema = Schema.Struct({
  Config: NotificationChannelConfig_1,
});

/**
 * The AWSNotificationChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNotificationChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("devopsguru"),
  resource: Schema.tag("notificationchannel"),
});

/**
 * The AWSNotificationChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNotificationChannelResource<
  Props = AWSNotificationChannelProps,
> extends ResourceDeclaration<
  typeof AWSNotificationChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSNotificationChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNotificationChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSNotificationChannelOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSNotificationChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNotificationChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNotificationChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNotificationChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNotificationChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNotificationChannelResource(fields);
}

/**
 * The AWSNotificationChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNotificationChannel = Effect.fn("AWSNotificationChannel")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSNotificationChannelProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSNotificationChannelPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSNotificationChannelResourceTypeSchema,
      {
        propsSchema: AWSNotificationChannelPropsSchema,
        requestSchema: AWSNotificationChannelRequestSchema,
        outputsSchema: AWSNotificationChannelOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSNotificationChannelResource =
      createAWSNotificationChannelDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
