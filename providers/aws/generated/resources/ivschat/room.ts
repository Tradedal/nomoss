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
    "^$|^arn:aws:lambda:[a-z0-9-]+:[0-9]{12}:function:.+",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:ivschat:[a-z0-9-]+:[0-9]+:logging-configuration\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:ivschat:[a-z0-9-]+:[0-9]+:room\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const ResourceInputAlternatives = Schema.Literals(["ALLOW", "DENY"]).annotate({
  description:
    "Specifies the fallback behavior if the handler does not return a valid response, encounters an error, or times out.",
});

const MessageReviewHandler = Schema.Struct({
  FallbackResult: Schema.optionalKey(ResourceInputAlternatives),
  Uri: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "Identifier of the message review handler.",
      }).check(Schema.isMaxCodePoints(170), resourcePattern_1),
    ]),
  ),
}).annotate({
  description: "Configuration information for optional review of messages.",
  identifier: "MessageReviewHandler",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

const MessageReviewHandler_1 = Schema.Struct({
  FallbackResult: Schema.optionalKey(ResourceInputAlternatives),
  Uri: Schema.optionalKey(
    Schema.String.annotate({
      description: "Identifier of the message review handler.",
    }).check(Schema.isMaxCodePoints(170), resourcePattern_1),
  ),
}).annotate({
  description: "Configuration information for optional review of messages.",
  identifier: "MessageReviewHandler_1",
});

export type AWSRoomProps = typeof AWSRoomPropsSchema.Type;

export const AWSRoomResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ivschat",
  resource: "room",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSRoomPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the room. The value does not need to be unique.",
      }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
    ),
    LoggingConfigurationIdentifiers: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ivschat"),
                resource: Schema.Literal("loggingconfiguration"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["Arn"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            resourcePattern_3,
          ),
        ]),
      )
        .annotate({
          description:
            "Array of logging configuration identifiers attached to the room.",
        })
        .check(
          Schema.isMinLength(0),
          Schema.isMaxLength(50),
          Schema.isUnique(),
        ),
    ),
    MaximumMessageLength: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The maximum number of characters in a single message.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(500),
      ),
    ),
    MaximumMessageRatePerSecond: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of messages per second that can be sent to the room.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(10),
      ),
    ),
    MessageReviewHandler: Schema.optionalKey(MessageReviewHandler),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSRoomResourceSchema,
);

export type AWSRoomOutputs = typeof AWSRoomOutputsSchema.Type;

export const AWSRoomOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Room ARN is automatically generated on creation and assigned as the unique identifier.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The system-generated ID of the room.",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_5,
    ),
  ),
});

export type AWSRoomRequest = typeof AWSRoomRequestSchema.Type;

export const AWSRoomRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the room. The value does not need to be unique.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
  ),
  LoggingConfigurationIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_3,
      ),
    )
      .annotate({
        description:
          "Array of logging configuration identifiers attached to the room.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
  MaximumMessageLength: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum number of characters in a single message.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(500),
    ),
  ),
  MaximumMessageRatePerSecond: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of messages per second that can be sent to the room.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  MessageReviewHandler: Schema.optionalKey(MessageReviewHandler_1),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSRoomResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRoomResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivschat"),
  resource: Schema.tag("room"),
});

/**
 * The AWSRoomResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRoomResource<Props = AWSRoomProps> extends ResourceDeclaration<
  typeof AWSRoomResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRoomOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRoomOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRoomOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRoomOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRoomDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRoomDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSRoomResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRoomResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRoomResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRoomResource(fields);
}

/**
 * The AWSRoom function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRoom = Effect.fn("AWSRoom")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRoomProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRoomPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSRoomResourceTypeSchema, {
    propsSchema: AWSRoomPropsSchema,
    requestSchema: AWSRoomRequestSchema,
    outputsSchema: AWSRoomOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSRoomResource = createAWSRoomDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
