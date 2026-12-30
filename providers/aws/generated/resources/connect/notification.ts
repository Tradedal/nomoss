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
  new globalThis.RegExp("^.{0,500}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^.{0,2048}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/notification\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^.{0,256}$", "u"),
);

const LocalizedString = Schema.String.annotate({
  description: "Localized notification content",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^.{0,500}$",
    identifier: "LocalizedString",
  }),
);

const NotificationContent = Schema.Struct({
  EnUS: Schema.optionalKey(LocalizedString),
  DeDE: Schema.optionalKey(LocalizedString),
  EsES: Schema.optionalKey(LocalizedString),
  FrFR: Schema.optionalKey(LocalizedString),
  IdID: Schema.optionalKey(LocalizedString),
  ItIT: Schema.optionalKey(LocalizedString),
  JaJP: Schema.optionalKey(LocalizedString),
  KoKR: Schema.optionalKey(LocalizedString),
  PtBR: Schema.optionalKey(LocalizedString),
  ZhCN: Schema.optionalKey(LocalizedString),
  ZhTW: Schema.optionalKey(LocalizedString),
}).annotate({
  description: "The content of a notification",
  identifier: "NotificationContent",
});

const Arn = Schema.String.annotate({
  description: "The identifier of the instance.",
}).check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^.{0,2048}$",
    identifier: "Arn",
  }),
);

const RecipientList = Schema.Array(Arn)
  .annotate({ description: "The recipients of the notification." })
  .check(
    Schema.isMaxLength(200),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "RecipientList",
    }),
  );

const Priority = Schema.Literals(["HIGH", "LOW"]).annotate({
  description:
    "The priority of notification. In the Amazon Connect console, when you create a notification, you are prompted to assign one of the following priorities: High (HIGH) or LOW (LOW)",
  identifier: "Priority",
});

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
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_3),
  Content: NotificationContent,
  Recipients: Schema.optionalKey(RecipientList),
  Priority: Schema.optionalKey(Priority),
  ExpiresAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time a notification will expire",
    }).check(resourcePattern_4),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "One or more tags." })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSNotificationProps = typeof AWSNotificationPropsSchema.Type;

export const AWSNotificationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "notification",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Recipients"],
        ["InstanceArn"],
        ["ExpiresAt"],
        ["Priority"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSNotificationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNotificationResourceSchema,
);

export type AWSNotificationOutputs = typeof AWSNotificationOutputsSchema.Type;

export const AWSNotificationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the notification.",
    }).check(resourcePattern_5),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the notification.",
    }).check(resourcePattern_6),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time a notification was created",
    }).check(resourcePattern_4),
  ),
});

export type AWSNotificationRequest = typeof AWSNotificationRequestSchema.Type;

export const AWSNotificationRequestSchema = ResourceInputProperties;

/**
 * The AWSNotificationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNotificationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("notification"),
});

/**
 * The AWSNotificationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNotificationResource<
  Props = AWSNotificationProps,
> extends ResourceDeclaration<
  typeof AWSNotificationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSNotificationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSNotificationOutputsSchema.fields.Id),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSNotificationOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNotificationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNotificationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNotificationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNotificationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNotificationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNotificationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNotificationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNotificationResource(fields);
}

/**
 * The AWSNotification function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNotification = Effect.fn("AWSNotification")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNotificationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSNotificationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNotificationResourceTypeSchema,
    {
      propsSchema: AWSNotificationPropsSchema,
      requestSchema: AWSNotificationRequestSchema,
      outputsSchema: AWSNotificationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNotificationResource = createAWSNotificationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
