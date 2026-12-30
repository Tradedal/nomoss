// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^https?:\\/\\/.+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*$", "u"),
);

const HttpsNotificationConfiguration = Schema.Struct({
  AuthorizationApiKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The key name for the notification subscription.",
    }),
  ),
  AuthorizationApiKeyValue: Schema.optionalKey(
    Schema.String.annotate({
      description: "The key value for the notification subscription.",
    }),
  ),
  Endpoint: Schema.String.annotate({
    description: "The subscription endpoint in Security Lake.",
  }).check(resourcePattern_1),
  HttpMethod: Schema.optionalKey(
    Schema.Literals(["POST", "PUT"]).annotate({
      description: "The HTTPS method used for the notification subscription.",
    }),
  ),
  TargetRoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the EventBridge API destinations IAM role that you created.",
  }).check(resourcePattern_2),
}).annotate({
  description: "The configuration for HTTPS subscriber notification.",
  identifier: "HttpsNotificationConfiguration",
});

const SqsNotificationConfiguration = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description:
    "The configurations for SQS subscriber notification. The members of this structure are context-dependent.",
  identifier: "SqsNotificationConfiguration",
});

const SqsNotificationConfiguration_1 = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description:
    "The configurations for SQS subscriber notification. The members of this structure are context-dependent.",
  identifier: "SqsNotificationConfiguration_1",
});

const NotificationConfiguration = Schema.Union(
  [
    Schema.Struct({
      HttpsNotificationConfiguration: HttpsNotificationConfiguration,
      SqsNotificationConfiguration: Schema.optionalKey(
        SqsNotificationConfiguration,
      ),
    }),
    Schema.Struct({
      HttpsNotificationConfiguration: Schema.optionalKey(
        HttpsNotificationConfiguration,
      ),
      SqsNotificationConfiguration: SqsNotificationConfiguration_1,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "NotificationConfiguration" });

const SqsNotificationConfiguration_2 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({
  description:
    "The configurations for SQS subscriber notification. The members of this structure are context-dependent.",
  identifier: "SqsNotificationConfiguration_2",
});

const NotificationConfiguration_1 = Schema.Union(
  [
    Schema.Struct({
      HttpsNotificationConfiguration: HttpsNotificationConfiguration,
      SqsNotificationConfiguration: Schema.optionalKey(
        SqsNotificationConfiguration_2,
      ),
    }),
    Schema.Struct({
      HttpsNotificationConfiguration: Schema.optionalKey(
        HttpsNotificationConfiguration,
      ),
      SqsNotificationConfiguration: SqsNotificationConfiguration_2,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "NotificationConfiguration_1" });

export type AWSSubscriberNotificationProps =
  typeof AWSSubscriberNotificationPropsSchema.Type;

export const AWSSubscriberNotificationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securitylake",
    resource: "subscribernotification",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["SubscriberArn"]],
    },
    primaryIdentifier: ["/properties/SubscriberArn"],
  });

export const AWSSubscriberNotificationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    NotificationConfiguration: NotificationConfiguration,
    SubscriberArn: Schema.String.annotate({
      description: "The ARN for the subscriber",
    }).check(resourcePattern_2),
  }),
  AWSSubscriberNotificationResourceSchema,
);

export type AWSSubscriberNotificationOutputs =
  typeof AWSSubscriberNotificationOutputsSchema.Type;

export const AWSSubscriberNotificationOutputsSchema = Schema.Struct({
  SubscriberEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The endpoint the subscriber should listen to for notifications",
    }),
  ),
  SubscriberArn: Schema.String.annotate({
    description: "The ARN for the subscriber",
  }).check(resourcePattern_2),
});

export type AWSSubscriberNotificationRequest =
  typeof AWSSubscriberNotificationRequestSchema.Type;

export const AWSSubscriberNotificationRequestSchema = Schema.Struct({
  NotificationConfiguration: NotificationConfiguration_1,
  SubscriberArn: Schema.String.annotate({
    description: "The ARN for the subscriber",
  }).check(resourcePattern_2),
});

/**
 * The AWSSubscriberNotificationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubscriberNotificationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securitylake"),
  resource: Schema.tag("subscribernotification"),
});

/**
 * The AWSSubscriberNotificationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubscriberNotificationResource<
  Props = AWSSubscriberNotificationProps,
> extends ResourceDeclaration<
  typeof AWSSubscriberNotificationResourceTypeSchema.Type,
  Props
> {
  /**
   * The SubscriberEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscriberEndpoint() {
    return this.readOutput(
      "SubscriberEndpoint",
      Schema.requiredKey(
        AWSSubscriberNotificationOutputsSchema.fields.SubscriberEndpoint,
      ),
    );
  }
  /**
   * The SubscriberArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscriberArn() {
    return this.readOutput(
      "SubscriberArn",
      AWSSubscriberNotificationOutputsSchema.fields.SubscriberArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSubscriberNotificationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSubscriberNotificationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSubscriberNotificationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubscriberNotificationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSubscriberNotificationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubscriberNotificationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubscriberNotificationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubscriberNotificationResource(fields);
}

/**
 * The AWSSubscriberNotification function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubscriberNotification = Effect.fn("AWSSubscriberNotification")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSubscriberNotificationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSubscriberNotificationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSubscriberNotificationResourceTypeSchema,
      {
        propsSchema: AWSSubscriberNotificationPropsSchema,
        requestSchema: AWSSubscriberNotificationRequestSchema,
        outputsSchema: AWSSubscriberNotificationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSubscriberNotificationResource =
      createAWSSubscriberNotificationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
