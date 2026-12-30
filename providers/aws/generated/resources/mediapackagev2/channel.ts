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

const InputSwitchConfiguration = Schema.Struct({
  MQCSInputSwitching: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>When true, AWS Elemental MediaPackage performs input switching based on the MQCS. Default is false. This setting is valid only when <code>InputType</code> is <code>CMAF</code>.</p>",
    }),
  ),
  PreferredInput: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>For CMAF inputs, indicates which input MediaPackage should prefer when both inputs have equal MQCS scores. Select <code>1</code> to prefer the first ingest endpoint, or <code>2</code> to prefer the second ingest endpoint. If you don't specify a preferred input, MediaPackage uses its default switching behavior when MQCS scores are equal.</p>",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
}).annotate({
  description:
    "<p>The configuration for input switching based on the media quality confidence score (MQCS) as provided from AWS Elemental MediaLive.</p>",
  identifier: "InputSwitchConfiguration",
});

const InputType = Schema.Literals(["HLS", "CMAF"]).annotate({
  identifier: "InputType",
});

const OutputHeaderConfiguration = Schema.Struct({
  PublishMQCS: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>When true, AWS Elemental MediaPackage includes the MQCS in responses to the CDN. This setting is valid only when <code>InputType</code> is <code>CMAF</code>.</p>",
    }),
  ),
}).annotate({
  description:
    "<p>The settings for what common media server data (CMSD) headers AWS Elemental MediaPackage includes in responses to the CDN.</p>",
  identifier: "OutputHeaderConfiguration",
});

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
  ChannelName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>Enter any descriptive text that helps you to identify the channel.</p>",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  InputSwitchConfiguration: Schema.optionalKey(InputSwitchConfiguration),
  InputType: Schema.optionalKey(InputType),
  OutputHeaderConfiguration: Schema.optionalKey(OutputHeaderConfiguration),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

const IngestEndpoint = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The system-generated unique identifier for the IngestEndpoint.</p>",
    }),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The ingest domain URL where the source stream should be sent.</p>",
    }),
  ),
}).annotate({
  description:
    "<p>The ingest domain URL where the source stream should be sent.</p>",
  identifier: "IngestEndpoint",
});

export type AWSChannelProps = typeof AWSChannelPropsSchema.Type;

export const AWSChannelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediapackagev2",
  resource: "channel",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ChannelGroupName"], ["ChannelName"], ["InputType"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSChannelResourceSchema,
);

export type AWSChannelOutputs = typeof AWSChannelOutputsSchema.Type;

export const AWSChannelOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon Resource Name (ARN) associated with the resource.</p>",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The date and time the channel was created.</p>",
      format: "date-time",
    }),
  ),
  IngestEndpoints: Schema.optionalKey(
    Schema.Array(IngestEndpoint).annotate({
      description: "<p>The list of ingest endpoints.</p>",
    }),
  ),
  IngestEndpointUrls: Schema.optionalKey(Schema.Array(Schema.String)),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The date and time the channel was modified.</p>",
      format: "date-time",
    }),
  ),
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
  service: Schema.tag("mediapackagev2"),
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
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The IngestEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IngestEndpoints() {
    return this.readOutput(
      "IngestEndpoints",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.IngestEndpoints),
    );
  }
  /**
   * The IngestEndpointUrls getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IngestEndpointUrls() {
    return this.readOutput(
      "IngestEndpointUrls",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.IngestEndpointUrls),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.ModifiedAt),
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
