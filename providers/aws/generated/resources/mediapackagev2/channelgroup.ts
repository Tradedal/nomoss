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
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ChannelGroupName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Enter any descriptive text that helps you to identify the channel group.</p>",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSChannelGroupProps = typeof AWSChannelGroupPropsSchema.Type;

export const AWSChannelGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediapackagev2",
    resource: "channelgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ChannelGroupName"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSChannelGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSChannelGroupResourceSchema,
);

export type AWSChannelGroupOutputs = typeof AWSChannelGroupOutputsSchema.Type;

export const AWSChannelGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon Resource Name (ARN) associated with the resource.</p>",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The date and time the channel group was created.</p>",
      format: "date-time",
    }),
  ),
  EgressDomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The output domain where the source stream should be sent. Integrate the domain with a downstream CDN (such as Amazon CloudFront) or playback device.</p>",
    }),
  ),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The date and time the channel group was modified.</p>",
      format: "date-time",
    }),
  ),
});

export type AWSChannelGroupRequest = typeof AWSChannelGroupRequestSchema.Type;

export const AWSChannelGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSChannelGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSChannelGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediapackagev2"),
  resource: Schema.tag("channelgroup"),
});

/**
 * The AWSChannelGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSChannelGroupResource<
  Props = AWSChannelGroupProps,
> extends ResourceDeclaration<
  typeof AWSChannelGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSChannelGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSChannelGroupOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The EgressDomain getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EgressDomain() {
    return this.readOutput(
      "EgressDomain",
      Schema.requiredKey(AWSChannelGroupOutputsSchema.fields.EgressDomain),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSChannelGroupOutputsSchema.fields.ModifiedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSChannelGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSChannelGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSChannelGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSChannelGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSChannelGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSChannelGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSChannelGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSChannelGroupResource(fields);
}

/**
 * The AWSChannelGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSChannelGroup = Effect.fn("AWSChannelGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSChannelGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSChannelGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSChannelGroupResourceTypeSchema,
    {
      propsSchema: AWSChannelGroupPropsSchema,
      requestSchema: AWSChannelGroupRequestSchema,
      outputsSchema: AWSChannelGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSChannelGroupResource = createAWSChannelGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
