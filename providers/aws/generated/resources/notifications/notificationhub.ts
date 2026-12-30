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

const Region = Schema.String.annotate({
  description: "Region that NotificationHub is present in.",
}).check(
  Schema.isMinCodePoints(2),
  Schema.isMaxCodePoints(25).annotate({
    expected: "a string with at most 25 code points",
    identifier: "Region",
  }),
);

const ResourceInputProperties = Schema.Struct({ Region: Region });

const NotificationHubStatus = Schema.Literals([
  "ACTIVE",
  "REGISTERING",
  "DEREGISTERING",
  "INACTIVE",
]).annotate({ identifier: "NotificationHubStatus" });

const NotificationHubStatusSummary = Schema.Struct({
  NotificationHubStatus: NotificationHubStatus,
  NotificationHubStatusReason: Schema.String,
}).annotate({ identifier: "NotificationHubStatusSummary" });

export type AWSNotificationHubProps = typeof AWSNotificationHubPropsSchema.Type;

export const AWSNotificationHubResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "notifications",
    resource: "notificationhub",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Region"]],
    },
    primaryIdentifier: ["/properties/Region"],
  });

export const AWSNotificationHubPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNotificationHubResourceSchema,
);

export type AWSNotificationHubOutputs =
  typeof AWSNotificationHubOutputsSchema.Type;

export const AWSNotificationHubOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  NotificationHubStatusSummary: Schema.optionalKey(
    NotificationHubStatusSummary,
  ),
  Region: Region,
});

export type AWSNotificationHubRequest =
  typeof AWSNotificationHubRequestSchema.Type;

export const AWSNotificationHubRequestSchema = ResourceInputProperties;

/**
 * The AWSNotificationHubResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNotificationHubResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("notifications"),
  resource: Schema.tag("notificationhub"),
});

/**
 * The AWSNotificationHubResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNotificationHubResource<
  Props = AWSNotificationHubProps,
> extends ResourceDeclaration<
  typeof AWSNotificationHubResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSNotificationHubOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The NotificationHubStatusSummary getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NotificationHubStatusSummary() {
    return this.readOutput(
      "NotificationHubStatusSummary",
      Schema.requiredKey(
        AWSNotificationHubOutputsSchema.fields.NotificationHubStatusSummary,
      ),
    );
  }
  /**
   * The Region getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Region() {
    return this.readOutput(
      "Region",
      AWSNotificationHubOutputsSchema.fields.Region,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNotificationHubOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNotificationHubOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNotificationHubDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNotificationHubDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNotificationHubResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNotificationHubResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNotificationHubResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNotificationHubResource(fields);
}

/**
 * The AWSNotificationHub function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNotificationHub = Effect.fn("AWSNotificationHub")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSNotificationHubProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSNotificationHubPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSNotificationHubResourceTypeSchema,
      {
        propsSchema: AWSNotificationHubPropsSchema,
        requestSchema: AWSNotificationHubRequestSchema,
        outputsSchema: AWSNotificationHubOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSNotificationHubResource =
      createAWSNotificationHubDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
