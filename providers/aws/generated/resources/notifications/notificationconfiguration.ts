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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[^\\u0001-\\u001F\\u007F-\\u009F]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_\\-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]{3,10}:notifications::[0-9]{12}:configuration\\/[a-z0-9]{27}$",
    "u",
  ),
);

const AggregationDuration = Schema.Literals(["LONG", "SHORT", "NONE"]).annotate(
  { identifier: "AggregationDuration" },
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const TagMap = Schema.Array(Tag).annotate({
  description: "A list of tags that are attached to the role.",
  identifier: "TagMap",
});

const ResourceInputProperties = Schema.Struct({
  AggregationDuration: Schema.optionalKey(AggregationDuration),
  Description: Schema.String.check(
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(TagMap),
});

const NotificationConfigurationStatus = Schema.Literals([
  "ACTIVE",
  "PARTIALLY_ACTIVE",
  "INACTIVE",
  "DELETING",
]).annotate({ identifier: "NotificationConfigurationStatus" });

export type AWSNotificationConfigurationProps =
  typeof AWSNotificationConfigurationPropsSchema.Type;

export const AWSNotificationConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "notifications",
    resource: "notificationconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Tags"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSNotificationConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNotificationConfigurationResourceSchema,
);

export type AWSNotificationConfigurationOutputs =
  typeof AWSNotificationConfigurationOutputsSchema.Type;

export const AWSNotificationConfigurationOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Status: Schema.optionalKey(NotificationConfigurationStatus),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
});

export type AWSNotificationConfigurationRequest =
  typeof AWSNotificationConfigurationRequestSchema.Type;

export const AWSNotificationConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSNotificationConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNotificationConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("notifications"),
  resource: Schema.tag("notificationconfiguration"),
});

/**
 * The AWSNotificationConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNotificationConfigurationResource<
  Props = AWSNotificationConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSNotificationConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSNotificationConfigurationOutputsSchema.fields.CreationTime,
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
      Schema.requiredKey(
        AWSNotificationConfigurationOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSNotificationConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSNotificationConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSNotificationConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSNotificationConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNotificationConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSNotificationConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNotificationConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNotificationConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNotificationConfigurationResource(fields);
}

/**
 * The AWSNotificationConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNotificationConfiguration = Effect.fn(
  "AWSNotificationConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNotificationConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSNotificationConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNotificationConfigurationResourceTypeSchema,
    {
      propsSchema: AWSNotificationConfigurationPropsSchema,
      requestSchema: AWSNotificationConfigurationRequestSchema,
      outputsSchema: AWSNotificationConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNotificationConfigurationResource =
    createAWSNotificationConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
