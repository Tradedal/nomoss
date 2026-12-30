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
  new globalThis.RegExp("(^[a-zA-Z0-9._\\-]+$)", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("(^[a-zA-Z0-9._/\\-:]+$)", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("(.*)", "u"));

const ChannelName = Schema.String.annotate({
  description: "The name of the channel.",
}).check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(128),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp (^[a-zA-Z0-9._\\-]+$)",
    identifier: "ChannelName",
  }),
);

const Destination = Schema.Struct({
  Type: Schema.Literal("EVENT_DATA_STORE").annotate({
    description: "The type of destination for events arriving from a channel.",
  }),
  Location: Schema.String.annotate({
    description: "The ARN of a resource that receives events from a channel.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(1024),
    resourcePattern_2,
  ),
}).annotate({
  description: "The resource that receives events arriving from a channel.",
  identifier: "Destination",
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
  Name: Schema.optionalKey(ChannelName),
  Source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of an on-premises storage solution or application, or a partner event source.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  Destinations: Schema.optionalKey(
    Schema.Array(Destination)
      .annotate({
        description:
          "One or more resources to which events arriving through a channel are logged and stored.",
      })
      .check(Schema.isMaxLength(10), Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

const ChannelArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of a channel.",
}).check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(256),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp (^[a-zA-Z0-9._/\\-:]+$)",
    identifier: "ChannelArn",
  }),
);

export type AWSChannelProps = typeof AWSChannelPropsSchema.Type;

export const AWSChannelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudtrail",
  resource: "channel",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Source"]],
  },
  primaryIdentifier: ["/properties/ChannelArn"],
});

export const AWSChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSChannelResourceSchema,
);

export type AWSChannelOutputs = typeof AWSChannelOutputsSchema.Type;

export const AWSChannelOutputsSchema = Schema.Struct({
  ChannelArn: Schema.optionalKey(ChannelArn),
});

export type AWSChannelRequest = typeof AWSChannelRequestSchema.Type;

export const AWSChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudtrail"),
  resource: Schema.tag("channel"),
});

/**
 * The AWSChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSChannelResource<
  Props = AWSChannelProps,
> extends ResourceDeclaration<typeof AWSChannelResourceTypeSchema.Type, Props> {
  /**
   * The ChannelArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChannelArn() {
    return this.readOutput(
      "ChannelArn",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.ChannelArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSChannelOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSChannelResource(fields);
}

/**
 * The AWSChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSChannel = Effect.fn("AWSChannel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSChannelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSChannelPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSChannelResourceTypeSchema,
    {
      propsSchema: AWSChannelPropsSchema,
      requestSchema: AWSChannelRequestSchema,
      outputsSchema: AWSChannelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSChannelResource = createAWSChannelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
