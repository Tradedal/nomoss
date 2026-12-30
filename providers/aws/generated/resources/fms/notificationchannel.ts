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
  new globalThis.RegExp("^([^\\s]+)$", "u"),
);

const ResourceArn = Schema.String.annotate({
  description: "A resource ARN.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^([^\\s]+)$",
    identifier: "ResourceArn",
  }),
);

const ResourceInputProperties = Schema.Struct({
  SnsRoleName: ResourceArn,
  SnsTopicArn: ResourceArn,
});

export type AWSNotificationChannelProps =
  typeof AWSNotificationChannelPropsSchema.Type;

export const AWSNotificationChannelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "fms",
    resource: "notificationchannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SnsTopicArn"]],
    },
    primaryIdentifier: ["/properties/SnsTopicArn"],
  });

export const AWSNotificationChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNotificationChannelResourceSchema,
);

export type AWSNotificationChannelOutputs =
  typeof AWSNotificationChannelOutputsSchema.Type;

export const AWSNotificationChannelOutputsSchema = Schema.Struct({
  SnsTopicArn: ResourceArn,
});

export type AWSNotificationChannelRequest =
  typeof AWSNotificationChannelRequestSchema.Type;

export const AWSNotificationChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSNotificationChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNotificationChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("fms"),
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
   * The SnsTopicArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SnsTopicArn() {
    return this.readOutput(
      "SnsTopicArn",
      AWSNotificationChannelOutputsSchema.fields.SnsTopicArn,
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
